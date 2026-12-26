from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlsplit
from pathlib import Path

root = Path(__file__).resolve().parent / 'public'

class Town(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(root), **kwargs)

    def send_head(self):
        if urlsplit(self.path).path in ('/download', '/download/'):
            self.path = '/sunbay-web.zip'
        return super().send_head()

if __name__ == '__main__':
    ThreadingHTTPServer(('0.0.0.0', 3000), Town).serve_forever()
