"""Daily source acquisition and immutable UTC snapshots. Run from any cwd."""
import csv, datetime as dt, io, json, pathlib, re, urllib.request, hashlib, copy, base64
ROOT=pathlib.Path(__file__).resolve().parents[1]
P=ROOT/'data/latest.json'
CR='https://www.coralreefwatch.noaa.gov/data_current/5km/v3.1_op/daily/txt/5km-v3.1_stats-alert01_baa5_dailyupdate.txt'
CI='https://www.iattc.org/en-US/Data/cumulative-catch'
NOW=dt.datetime.now(dt.timezone.utc).date().isoformat()
def get(url):
 with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'SilencioBajoElAgua/3 research art'}),timeout=45) as r:
  return r.read().decode('utf-8-sig')
def coral_rows(text):
 reader=csv.DictReader(io.StringIO(text),skipinitialspace=True)
 expected={'Date','Global #','Pacific #','Atlantic #','Indian #','Global %','Pacific %','Atlantic %','Indian %'}
 if not expected.issubset(reader.fieldnames or []): raise ValueError('Unexpected NOAA headers')
 latest=None
 for row in reader:
  try:
   day=dt.date.fromisoformat(row['Date'].replace('/','-')).isoformat()
   counts=[int(row[k+' #']) for k in ('Global','Pacific','Atlantic','Indian')]
   frac=[float(row[k+' %']) for k in ('Global','Pacific','Atlantic','Indian')]
   if day>NOW or min(counts)<0 or sum(counts[1:])!=counts[0] or not all(0<=v<=1 for v in frac): continue
   if latest is None or day>=latest[0]:latest=(day,counts,frac)
  except (ValueError,TypeError,KeyError,AttributeError):continue
 if latest is None:raise ValueError('No valid NOAA data')
 return latest

def make_coral(day,counts,frac):
 items=[]
 for i,(region,lon,lat) in enumerate([('Mundial',None,None),('Pacífico tropical',-155,5),('Atlántico tropical',-44,12),('Índico tropical',73,-9)]):
  items.append(dict(name='Arrecifes coralinos',region=region,value=round(frac[i]*100,5),unit='%',period=day,source='NOAA Coral Reef Watch · BSE ≥ alerta 1',url=CR,metric='Píxeles con arrecife bajo estrés de blanqueamiento',lon=lon,lat=lat,days=None,detail=f'{counts[i]:,} píxeles de 5 km con arrecifes bajo alerta; proporción del total de píxeles con arrecifes de la cuenca. No es mortalidad. Marcador de cuenca, no coordenada del arrecife.',area=None,pixels=counts[i]))
 return dict(global_=items[0],records=items[1:])
def update_coral(d,text):
 day,counts,frac=coral_rows(text)
 old=d['layers']['coral']['global']
 if old and re.fullmatch(r'\d{4}-\d{2}-\d{2}',old['period']) and day<old['period']:raise ValueError('NOAA response older than stored data')
 res=make_coral(day,counts,frac); d['layers']['coral'].update({'global':res['global_'],'records':res['records']})

def update_tuna(d,html):
 from bs4 import BeautifulSoup
 s=BeautifulSoup(html,'html.parser'); page=' '.join(s.stripped_strings)
 m=re.search(r'period\s+(\d{1,2}\s+[A-Za-z]+)\s*[-–]\s*(\d{1,2}\s+[A-Za-z]+\s+\d{4})',page,re.I)
 if not m: raise ValueError('IATTC period missing')
 end=dt.datetime.strptime(m[2],'%d %B %Y').date();start=dt.datetime.strptime(m[1]+' '+str(end.year),'%d %B %Y').date()
 if end<start or end.isoformat()>NOW:raise ValueError('Invalid IATTC date')
 chosen=None
 for table in s.find_all('table'):
  rows=[[c.get_text(' ',strip=True) for c in tr.find_all(['td','th'])] for tr in table.find_all('tr')]
  if not rows:continue
  head=[v.lower() for v in rows[0]]
  if not all(x in head for x in ['yellowfin','skipjack','bigeye']):continue
  totals=next((r for r in rows if r and r[0].lower()=='total'),None)
  if totals:
   chosen=[int(totals[head.index(x)].replace(',','').strip() or '0') for x in ['yellowfin','skipjack','bigeye']];break
 if not chosen or min(chosen)<0:raise ValueError('No valid IATTC totals')
 old=d['layers']['atun']['records']; oldperiod=old[0]['period']
 if end.isoformat()<oldperiod.split(' a ')[-1]:raise ValueError('IATTC response older than stored data')
 for record,val in zip(old,chosen):record.update(value=val,period=f'{start.isoformat()} a {end.isoformat()}',days=(end-start).days+1)

def save(d):
 text=json.dumps(d,ensure_ascii=False,indent=2,allow_nan=False)+'\n';P.write_text(text,encoding='utf8')
 # Embedded offline fallback data; online browser reads latest.json.
 (ROOT/'data/fallback.js').write_text('window.SILENCIO_DATA='+text.strip()+';\n',encoding='utf8')

def archive(d):
 folder=ROOT/'data/memoria';folder.mkdir(exist_ok=True); path=folder/f'{NOW}.json'
 if not path.exists():
  snapshot=copy.deepcopy(d);snapshot['memory_date']=NOW;snapshot['seed']=hashlib.sha256(NOW.encode()).hexdigest()[:16];path.write_text(json.dumps(snapshot,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
 (folder/'index.json').write_text(json.dumps(sorted([p.stem for p in folder.glob('????-??-??.json')],reverse=True))+'\n')

# V5: historical series and independent acquisition status.
from urllib.parse import urljoin, urlparse
import calendar, concurrent.futures

def bytes_get(url):
 with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'SilencioBajoElAgua/5 research art'}),timeout=35) as r:
  b=r.read(40_000_001)
 if len(b)>40_000_000:raise ValueError('Source too large')
 return b

def historical_coral(d,text):
 update_coral(d,text)
 rows=csv.DictReader(io.StringIO(text),skipinitialspace=True); vals={}
 for row in rows:
  try:
   day=dt.date.fromisoformat(row['Date'].replace('/','-'));f=float(row['Global %'])
   if day.isoformat()<=NOW and day.month==12 and day.day==6 and 0<=f<=1:vals[str(day.year)]=round(f*100,5)
  except (ValueError,KeyError,TypeError):continue
 if len(vals)<35:raise ValueError('Historical NOAA series incomplete')
 d['series']['coral']['values'].update(vals)

def series_record(d,k,year,value,url,source):
 s=d['series'][k];s['values'][str(year)]=value;s.setdefault('overrides',{})[str(year)]={'source':source,'url':url}
 return dict(name=k,region=s['region'],value=value,unit=s['unit'],period=str(year),source=source,url=url,metric=s['label'],detail=s['detail'],days=366 if calendar.isleap(year) else 365)

def update_whale(d):
 # Public OWID API: annual catches, updated from IWC. Explicitly select all-species series.
 url='https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false'
 rows=csv.DictReader(io.StringIO(get(url))); vals={}
 cols=[c for c in (rows.fieldnames or []) if 'all whale species' in c.lower()]
 for row in rows:
  try:
   y=int(row['Year']); entity=row.get('Entity','').lower()
   if cols and entity in ('world','all whale species'):v=float(row[cols[0]])
   elif entity=='all whale species':
    numeric=[c for c in rows.fieldnames if c not in ('Entity','Code','Year') and row.get(c)]
    if len(numeric)!=1:continue
    v=float(row[numeric[0]])
   else:continue
   if 1900<=y<=int(NOW[:4]) and 0<=v<200000 and v.is_integer():vals[y]=int(v)
  except (ValueError,KeyError,TypeError):continue
 if len(vals)<90 or max(vals)<2024:raise ValueError('OWID annual all-species schema or coverage changed')
 for y,v in vals.items():r=series_record(d,'ballena',y,v,url,'Rocha et al. / IWC · OWID, CC BY')
 y=max(vals);d['layers']['ballena']['global']=series_record(d,'ballena',y,vals[y],url,'Rocha et al. / IWC · OWID, CC BY')

def parse_report_pdf(raw,kind):
 import pdfplumber
 vals={}
 with pdfplumber.open(io.BytesIO(raw)) as pdf:
  for page in pdf.pages:
   txt=page.extract_text() or ''; norm=' '.join(txt.lower().split())
   if kind=='delfin':
    if not ('annual estimates of dolphin mortality' in norm or 'estimaciones anuales de la mortalidad de delfines' in norm):continue
    expected=10
   elif kind=='calamar':
    if not ('annual catch weights' in norm and 'jumbo flying squid' in norm):continue
    expected=None
   else:continue
   for table in page.extract_tables():
    for row in table:
     if not row:continue
     y=(row[0] or '').strip(); last=(row[-1] or '').strip()
     if not re.fullmatch(r'\d{4}',y) or not re.fullmatch(r'[\d,\s]+',last):continue
     if expected and len(row)!=expected:continue
     n=int(re.sub(r'\D','',last)); year=int(y)
     if 1979<=year<=int(NOW[:4]) and n>=0:vals[year]=n
   # Dolphin table has ten numeric columns and no horizontal cell borders in some editions.
   if kind=='delfin':
    for line in txt.splitlines():
     parts=line.split()
     if len(parts)==10 and re.fullmatch(r'\d{4}',parts[0]) and all(re.fullmatch(r'[\d,]+',a) for a in parts[1:]):
      nums=[int(a.replace(',','')) for a in parts];
      if abs(sum(nums[1:-1])-nums[-1])<=5:vals[nums[0]]=nums[-1]
 if len(vals)<(35 if kind=='delfin' else 20) or max(vals)<2025:raise ValueError('Annual report table not validated')
 return vals

def links(url):
 from bs4 import BeautifulSoup
 soup=BeautifulSoup(get(url),'html.parser');return [(urljoin(url,a['href']),' '.join(a.stripped_strings)) for a in soup.select('a[href]')]

def report_candidates(d,k):
 # Discover upcoming annual reports from public meeting pages; a changed site can require maintenance.
 existing=d['series'][k]['url']; found=[]; year=int(NOW[:4]);
 if k=='calamar':
  for y in (year,year-1):
   listing=f'https://sprfmo.int/meetings/scientific-committee/{y-2012}th-sc-{y}'
   try:
    for u,t in links(listing):
     if 'catch-and-effort-history' in u.lower() and 'squid' in u.lower() and '.pdf' in u.lower():found.append(u)
   except Exception:pass
 else:
  # Annual programme reports are attached to IATTC/AIDCP meeting pages.
  for num in range(54,54+2*max(0,year-2026)+3):
   listing=f'https://www.iattc.org/en-US/Event/DetailEvent/Event-AIDCP-{num}'
   try:
    for u,t in links(listing):
     if re.search(r'report.on.international.dolphin.conservation.program',u,re.I) and 'getattachment' in u.lower() and re.search(r'EN\.pdf',u,re.I):found.append(u)
   except Exception:pass
 return list(dict.fromkeys(found[::-1]+[existing]))[:8]

def update_report(d,k):
 last=max(map(int,d['series'][k]['values']));best=None
 for url in report_candidates(d,k):
  try:
   vals=parse_report_pdf(bytes_get(url),k)
   if max(vals)>=last and (best is None or max(vals)>max(best[0])):best=(vals,url)
  except Exception as e:print(k,'candidate rejected',str(e)[:120])
 if best is None:raise ValueError('No validated report; retained last available data')
 vals,url=best;source='SPRFMO · tabla anual de calamar gigante' if k=='calamar' else 'CIAT/AIDCP · tabla 3, mortalidad incidental'
 for y,v in vals.items():series_record(d,k,y,v,url,source)
 r=series_record(d,k,max(vals),vals[max(vals)],url,source);d['series'][k]['url']=url
 if k=='calamar':d['layers'][k]['records'][0].update(r)
 else:d['layers'][k]['global']=r

def update_tuna_live(d):
 update_tuna(d,get(CI))
 # Historical WCPFC series remains separate from current EPO data; do not merge different regions.

def update_krill(d):
 from bs4 import BeautifulSoup
 year=int(NOW[:4]);best=None
 for y in range(year,year-3,-1):
  url=f'https://fishdocs.ccamlr.org/FishRep_48_KRI_{y}.html'
  try:
   soup=BeautifulSoup(get(url),'html.parser')
   for table in soup.find_all('table'):
    rows=[[c.get_text(' ',strip=True) for c in tr.find_all(['td','th'])] for tr in table.find_all('tr')]
    header=' '.join(' '.join(r) for r in rows[:3])
    if not all(k in header for k in ('48.1','48.2','48.3','Total')):continue
    vals={}
    for r in rows:
     if len(r)!=9 or not re.fullmatch(r'\d{4}',r[0]):continue
     try:
      yy=int(r[0]);a,b,c,total=(int(r[j].replace(',','').replace(' ','')) for j in (1,3,5,7))
      if 2000<=yy<=year and min(a,b,c,total)>=0 and abs(a+b+c-total)<=3:vals[yy]=total
     except ValueError:continue
    if len(vals)>=20 and max(vals)>=max(map(int,d['series']['krill']['values'])):
     best=(vals,url,y);break
   if best:break
  except Exception:continue
 if not best:raise ValueError('No CCAMLR table validated; retained data')
 vals,url,y=best;source=f'CCAMLR · informe {y}, tabla de captura por temporada'
 for yy,v in vals.items():series_record(d,'krill',yy,v,url,source)
 latest=max(vals);d['layers']['krill']['records'][0].update(series_record(d,'krill',latest,vals[latest],url,source))

def update_anchoveta(d):
 # BCRP national industrial-use series: independent from total national historical landings.
 url=f'https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PM05116AA/json/2005/{NOW[:4]}'
 j=json.loads(get(url));series=j.get('config',{}).get('series',[])
 if not series or 'anchoveta' not in str(series).lower():raise ValueError('BCRP series identity not validated')
 vals={}
 for row in j.get('periods',[]):
  try:
   y=int(row['name']);v=float(str(row['values'][0]).replace(',','.'))*1000
   if 2005<=y<=int(NOW[:4]) and 0<=v<=20000000:vals[y]=round(v)
  except (ValueError,TypeError,KeyError,IndexError):continue
 if len(vals)<15 or max(vals)<2025:raise ValueError('BCRP series incomplete')
 y=max(vals);r=d['layers']['anchoveta']['records'][0];r.update(value=vals[y],period=str(y),source='BCRP · PM05116AA',url=url,days=366 if calendar.isleap(y) else 365)
 d['industrial_anchoveta']={'region':'Perú','unit':'t','metric':'Consumo industrial, serie independiente','values':{str(k):v for k,v in vals.items()},'url':url}

def cache_photos():
 # Cache only the attributed images declared in the project's manifest.
 manifest=json.loads((ROOT/'data/fotografias.json').read_text(encoding='utf8'))
 for row in manifest:
  dest=ROOT/row['local'];dest.parent.mkdir(exist_ok=True,parents=True)
  if dest.exists():continue
  for url in [row['imagen'],row.get('alternativa')]:
   if not url:continue
   try:
    raw=bytes_get(url)
    if not raw.startswith(b'\xff\xd8\xff'):raise ValueError('Not a JPEG')
    dest.write_bytes(raw);break
   except Exception as e:print('Photo not cached',row['grupo'],str(e)[:120])

def main():
 d=json.loads(P.read_text(encoding='utf8'));d['compiled']=NOW
 jobs={'coral':lambda x:historical_coral(x,get(CR)),'atun':update_tuna_live,'ballena':update_whale,'calamar':lambda x:update_report(x,'calamar'),'delfin':lambda x:update_report(x,'delfin'),'krill':update_krill,'anchoveta':update_anchoveta}
 def run(k,fn):
  draft=copy.deepcopy(d)
  try:fn(draft);return k,draft,{'date':NOW,'status':'ok'}
  except Exception as e:return k,None,{'date':NOW,'status':'error','message':str(e)[:180]}
 with concurrent.futures.ThreadPoolExecutor(max_workers=5) as ex:
  for k,draft,status in ex.map(lambda item:run(*item),jobs.items()):
   if draft is not None:d['layers'][k]=draft['layers'][k];d['series'][k]=draft['series'][k]
   if draft is not None and k=='anchoveta' and 'industrial_anchoveta' in draft:d['industrial_anchoveta']=draft['industrial_anchoveta']
   d['checked'][k]=status;print(k,status)
 save(d);archive(d);cache_photos()
if __name__=='__main__':main()
