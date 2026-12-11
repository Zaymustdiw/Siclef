#!/usr/bin/env python3
"""Build dist/Siclef.apk. Needs: aapt apksigner zipalign dalvik-exchange android-sdk-platform-23, a JDK and npm."""
import base64, os, pathlib, re, shutil, subprocess

root = pathlib.Path(__file__).resolve().parent
out = root / "build"
shutil.rmtree(out, ignore_errors=True)
for d in ("classes", "assets", "fonts"):
    (out / d).mkdir(parents=True)
(root / "dist").mkdir(exist_ok=True)

def run(*cmd, **kw):
    subprocess.run([str(c) for c in cmd], check=True, **kw)

# Fonts are embedded so the app needs no internet.
run("npm", "install", "--silent", "--no-save", "--prefix", out / "fonts",
    "@fontsource/figtree@5", "@fontsource/bricolage-grotesque@5")
css = ""
for pkg, family, weights in (("figtree", "Figtree", (400, 500, 700)),
                             ("bricolage-grotesque", "Bricolage Grotesque", (600, 800))):
    for w in weights:
        f = out / "fonts/node_modules/@fontsource" / pkg / "files" / f"{pkg}-latin-{w}-normal.woff2"
        data = base64.b64encode(f.read_bytes()).decode()
        css += f'@font-face{{font-family:"{family}";font-weight:{w};src:url(data:font/woff2;base64,{data}) format("woff2")}}'

page = (root / "web/index.html").read_text(encoding="utf-8")
page = re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>', lambda m: f"<style>{css}</style>", page)
(out / "assets/index.html").write_text(
    '<!doctype html><meta charset="utf-8">'
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    '<style>body{margin:0}[hidden]{display:none!important}</style>' + page, encoding="utf-8")

for script in ("occupation.js", "art.js", "world.js", "create.js", "studio.js", "life.js", "events.js", "faces.js", "eras.js", "content.js","engine.js","content2.js", "music.js"):
    shutil.copy(root / "web" / script, out / "assets" / script)

shutil.copytree(root / "web/audio", out / "assets/audio", dirs_exist_ok=True)

jar = "/usr/lib/android-sdk/platforms/android-23/android.jar"
run("javac", "-nowarn", "-source", "8", "-target", "8", "-bootclasspath", jar,
    "-d", out / "classes", *(root / "app/java").rglob("*.java"))
run("dalvik-exchange", "--dex", f"--output={out / 'classes.dex'}", out / "classes")
run("aapt", "package", "-f", "-M", root / "app/AndroidManifest.xml", "-S", root / "app/res",
    "-A", out / "assets", "-I", jar, "--min-sdk-version", "24", "--target-sdk-version", "34",
    "--version-code", "18", "--version-name", "0.16", "-F", out / "unsigned.apk")
run("aapt", "add", "unsigned.apk", "classes.dex", cwd=out)
run("zipalign", "-f", "4", out / "unsigned.apk", out / "aligned.apk")

key = pathlib.Path(os.environ.get("SICLEF_KEYSTORE", root.parent / "siclef-debug.keystore"))
if not key.exists():
    run("keytool", "-genkeypair", "-keystore", key, "-storepass", "android", "-keypass", "android",
        "-alias", "siclef", "-keyalg", "RSA", "-keysize", "2048", "-validity", "10000", "-dname", "CN=Siclef")
run("apksigner", "sign", "--ks", key, "--ks-pass", "pass:android", "--v4-signing-enabled", "false",
    "--out", root / "dist/Siclef.apk", out / "aligned.apk")
run("apksigner", "verify", "--verbose", root / "dist/Siclef.apk")
