from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlsplit, quote
from pathlib import Path

root = Path(__file__).resolve().parent / 'public'

class Town(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(root), **kwargs)

    def send_head(self):
        if urlsplit(self.path).path == '/AGENTS.md' and (root / 'AGENTS.md').is_file():
            source = root / 'AGENTS.md'
            self.send_response(200)
            self.send_header('Content-Type', 'text/markdown; charset=utf-8')
            self.send_header('Content-Length', str(source.stat().st_size))
            self.send_header('Content-Disposition', 'attachment; filename="AGENTS.md"')
            self.send_header('Cache-Control', 'no-store')
            self.end_headers()
            return source.open('rb')
        if urlsplit(self.path).path in ('/download', '/download/'):
            source = root / 'offline.html'
            self.send_response(200)
            self.send_header('Content-Type', 'application/octet-stream')
            self.send_header('Content-Length', str(source.stat().st_size))
            self.send_header('Content-Disposition', 'attachment; filename="Sunbay.html"; filename*=UTF-8\'\'' + quote('晴湾小镇.html'))
            self.send_header('Cache-Control', 'no-store')
            self.end_headers()
            return source.open('rb')
        return super().send_head()

if __name__ == '__main__':
    ThreadingHTTPServer(('0.0.0.0', 3000), Town).serve_forever()
