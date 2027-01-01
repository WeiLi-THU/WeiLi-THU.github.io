"""Refresh aggregate country-level visitor counts, without loading tracking images."""
from datetime import datetime, timezone
from pathlib import Path
import json
import re
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen

BASE = 'https://s05.flagcounter.com'
COUNTER = 'KAoL'
HISTORICAL = 572
CUTOVER = 4
COUNTRY_ROW = re.compile(r'<tr\b[^>]*>\s*<td width=20><font face=arial size=-2>(\d+)\.</font>.*?<td width=1%><font face=arial size=2>([\d,]+)</font></td>', re.I | re.S)


def parse_page(html):
    match = re.search(r'Countries\s+(\d+)\s*-\s*(\d+)\s+of\s+(\d+)\.', html, re.I)
    if not match:
        raise ValueError('Country summary missing')
    start, end, total = map(int, match.groups())
    counts = {int(rank): int(value.replace(',', '')) for rank, value in COUNTRY_ROW.findall(html)}
    if not (0 < start <= end <= total <= 250) or set(counts) != set(range(start, end + 1)):
        raise ValueError('Incomplete country rows')
    next_path = None
    if end < total:
        next_match = re.search(r'<a\s+href=["\']([^"\']+)["\'][^>]*title=["\']Next["\']', html, re.I)
        if not next_match:
            raise ValueError('Next page missing')
        next_path = next_match.group(1)
    return counts, total, next_path


def cumulative(historical, cutover, observed):
    if observed < cutover:
        raise ValueError('Counter fell below cutover')
    return historical + observed - cutover


def collect():
    path = f'/countries/{COUNTER}/'
    all_counts = {}
    expected_total = None
    while path:
        url = urljoin(BASE, path)
        parsed = urlsplit(url)
        if parsed.scheme != 'https' or parsed.netloc != urlsplit(BASE).netloc or not re.fullmatch(r'/(?:more|countries)/' + COUNTER + r'/(?:\d+)?', parsed.path):
            raise ValueError('Unexpected pagination URL')
        with urlopen(Request(url, headers={'User-Agent': 'WeiLi-homepage aggregate statistics'}), timeout=30) as response:
            html = response.read().decode('utf-8', 'replace')
        counts, total, path = parse_page(html)
        if set(counts) & set(all_counts) or (expected_total is not None and expected_total != total):
            raise ValueError('Counter changed during pagination')
        all_counts.update(counts)
        expected_total = total
    if set(all_counts) != set(range(1, expected_total + 1)):
        raise ValueError('Country rows incomplete')
    return sum(all_counts.values()), expected_total


def main():
    import sys
    destination = Path(sys.argv[1])
    previous = json.loads(destination.read_text()) if destination.exists() else {}
    observed, regions = collect()
    if observed < previous.get('observed', CUTOVER):
        raise ValueError('Counter decreased; retaining existing snapshot')
    value = {'historical': HISTORICAL, 'observed': observed, 'cutover': CUTOVER,
             'total': cumulative(HISTORICAL, CUTOVER, observed), 'regions': regions,
             'updated_at': datetime.now(timezone.utc).isoformat(timespec='seconds')}
    if all(previous.get(k) == v for k, v in value.items() if k != 'updated_at'):
        print('No new visitor counts; retaining existing snapshot')
        return
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(json.dumps(value, indent=2) + '\n')
    print(json.dumps(value))

if __name__ == '__main__':
    main()
