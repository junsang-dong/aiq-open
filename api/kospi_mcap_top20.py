"""
KOSPI 시가총액 상위 20종목 (어제 종가 기준)
FinanceDataReader StockListing('KRX') → Marcap 기준 정렬 후 KOSPI만 필터
"""
from http.server import BaseHTTPRequestHandler
import json

def get_kospi_top20():
    import FinanceDataReader as fdr
    krx = fdr.StockListing("KRX")
    kospi = krx[krx["Market"] == "KOSPI"].copy()
    kospi = kospi.sort_values("Marcap", ascending=False).head(20)
    return kospi[["Code", "Name", "Close", "Marcap", "Stocks"]].to_dict(orient="records")

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            rows = get_kospi_top20()
            body = json.dumps(
                [{"code": r["Code"], "name": r["Name"], "close": float(r["Close"]), "marcap": float(r["Marcap"]), "stocks": int(r["Stocks"])} for r in rows],
                ensure_ascii=False,
            )
        except Exception as e:
            body = json.dumps({"error": str(e)}, ensure_ascii=False)
            self.send_response(500)
            self.send_header("Content-type", "application/json; charset=utf-8")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            self.wfile.write(body.encode("utf-8"))
            return
        self.send_response(200)
        self.send_header("Content-type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body.encode("utf-8"))
