/* 栽培ノート：品目と農薬登録上の作物名の対応表、および照合
   作物群の所属は「農薬の適用病害虫の範囲及び使用方法に係る適用農作物等の名称について」
   （平成31年3月29日付け30消安第6281号、令和6年4月1日最終改正）の別紙表1による。
   改訂前の作物群名（あぶらな科野菜、うり科野菜、なす科野菜、とうがらし類など）は今の通知に定めがないため、
   自動判定には使わず「要確認」として表示する。 */
/* 品目ごとに、
   alias: 登録上の個別作物名
   g: 改訂後（30消安第6281号、令和6年4月1日最終改正）の作物群のうち、その品目が属するもの。[名称, 許す括弧内の区分]
   r: 改訂前の作物群名で、その品目が含まれる可能性があるもの。今の通知に定めがないため自動判定せず「要確認」として示す */
const CROP_ITEMS=[
 {name:'米',kana:['こめ','いね','稲','水稲','米'],alias:['稲','水稲','移植水稲','直播水稲','湛水直播水稲','乾田直播水稲','陸稲'],subs:['移植水稲','直播水稲','湛水直播水稲','乾田直播水稲','陸稲'],g:[['穀類']],r:[['水田作物']]},
 {name:'キャベツ',kana:['甘藍'],alias:['キャベツ'],g:[['野菜類'],['葉菜類'],['結球あぶらな科葉菜類']],r:[['あぶらな科野菜',['']]]},
 {name:'はくさい',kana:['白菜'],alias:['はくさい'],g:[['野菜類'],['葉菜類'],['結球あぶらな科葉菜類']],r:[['あぶらな科野菜',['']]]},
 {name:'こまつな',kana:['小松菜'],alias:['こまつな'],g:[['野菜類'],['葉菜類'],['非結球あぶらな科葉菜類']],r:[['あぶらな科野菜',['']]]},
 {name:'みずな',kana:['水菜','京菜','きょうな'],alias:['みずな'],g:[['野菜類'],['葉菜類'],['非結球あぶらな科葉菜類']],r:[['あぶらな科野菜',['']]]},
 {name:'ちんげんさい',kana:['チンゲンサイ','青梗菜'],alias:['チンゲンサイ'],g:[['野菜類'],['葉菜類'],['非結球あぶらな科葉菜類']],r:[['あぶらな科野菜',['']]]},
 {name:'ブロッコリー',alias:['ブロッコリー'],g:[['野菜類'],['あぶらな科野菜',['花蕾及び茎']]],r:[['あぶらな科野菜',['']]]},
 {name:'カリフラワー',kana:['花椰菜'],alias:['カリフラワー'],g:[['野菜類'],['あぶらな科野菜',['花蕾及び茎']],['はなやさい類']],r:[['あぶらな科野菜',['']]]},
 {name:'レタス',alias:['レタス'],g:[['野菜類'],['葉菜類'],['レタス類']]},
 {name:'ほうれんそう',kana:['ほうれん草','菠薐草'],alias:['ほうれんそう'],g:[['野菜類'],['葉菜類'],['ヒユ科葉菜類']]},
 {name:'しゅんぎく',kana:['春菊'],alias:['しゅんぎく'],g:[['野菜類'],['葉菜類'],['レタス類以外のきく科葉菜類']]},
 {name:'セルリー',kana:['セロリ'],alias:['セルリー'],g:[['野菜類'],['葉菜類'],['せり科葉菜類']]},
 {name:'みつば',kana:['三つ葉','三葉'],alias:['みつば'],g:[['野菜類'],['葉菜類'],['せり科葉菜類']]},
 {name:'だいこん',kana:['大根'],alias:['だいこん'],g:[['野菜類'],['根菜類']],r:[['あぶらな科野菜',['']]]},
 {name:'かぶ',kana:['蕪','かぶら'],alias:['かぶ'],g:[['野菜類'],['根菜類']],r:[['あぶらな科野菜',['']]]},
 {name:'にんじん',kana:['人参'],alias:['にんじん'],g:[['野菜類'],['根菜類']]},
 {name:'ごぼう',kana:['牛蒡'],alias:['ごぼう'],g:[['野菜類'],['根菜類']]},
 {name:'しょうが',kana:['生姜','生薑'],alias:['しょうが'],g:[['野菜類'],['根菜類']]},
 {name:'ばれいしょ',kana:['じゃがいも','ジャガイモ','馬鈴薯'],alias:['ばれいしょ'],g:[['野菜類'],['いも類']],r:[['なす科野菜']]},
 {name:'かんしょ',kana:['さつまいも','サツマイモ','甘藷','甘薯','薩摩芋','さつま芋'],alias:['かんしょ'],g:[['野菜類'],['いも類']]},
 {name:'さといも',kana:['里芋','里いも'],alias:['さといも'],g:[['野菜類'],['いも類']]},
 {name:'やまのいも',kana:['ながいも','やまいも','自然薯','山の芋','山芋','長芋','長いも'],alias:['やまのいも'],g:[['野菜類'],['いも類']]},
 {name:'トマト',alias:['トマト'],g:[['野菜類'],['なす科果菜類']],r:[['なす科野菜']]},
 {name:'なす',kana:['茄子','なすび'],alias:['なす'],g:[['野菜類'],['なす科果菜類']],r:[['なす科野菜']]},
 {name:'ピーマン',alias:['ピーマン'],g:[['野菜類'],['なす科果菜類'],['ピーマン及びとうがらし類']],r:[['なす科野菜'],['とうがらし類']]},
 {name:'ししとうがらし',kana:['ししとう','獅子唐','獅子唐辛子'],alias:['ししとう'],g:[['野菜類'],['なす科果菜類'],['ピーマン及びとうがらし類']],r:[['なす科野菜'],['とうがらし類']]},
 {name:'きゅうり',kana:['胡瓜'],alias:['きゅうり'],g:[['野菜類'],['うり類',['','未成熟']]],r:[['うり科野菜'],['うり科野菜類']]},
 {name:'にがうり',kana:['ゴーヤ','ゴーヤー','苦瓜'],alias:['にがうり'],g:[['野菜類'],['うり類',['','未成熟']]],r:[['うり科野菜'],['うり科野菜類']]},
 {name:'すいか',kana:['西瓜'],alias:['すいか'],g:[['野菜類'],['うり類',['','成熟']]],r:[['うり科野菜'],['うり科野菜類']]},
 {name:'メロン',alias:['メロン'],g:[['野菜類'],['うり類',['','成熟']]],r:[['うり科野菜'],['うり科野菜類']]},
 {name:'かぼちゃ',kana:['南瓜'],alias:['かぼちゃ'],g:[['野菜類'],['うり類',['','成熟']]],r:[['うり科野菜'],['うり科野菜類']]},
 {name:'ねぎ',kana:['葱','長ねぎ','長葱','白ねぎ','青ねぎ'],alias:['ねぎ'],g:[['野菜類'],['鱗茎類',['','葉物']]]},
 {name:'にら',kana:['韮'],alias:['にら'],g:[['野菜類'],['鱗茎類',['','葉物']]]},
 {name:'わけぎ',kana:['分葱'],alias:['わけぎ'],g:[['野菜類'],['鱗茎類',['','葉物']]]},
 {name:'たまねぎ',kana:['玉葱','玉ねぎ'],alias:['たまねぎ'],g:[['野菜類'],['鱗茎類',['','根物']]]},
 {name:'にんにく',kana:['大蒜'],alias:['にんにく'],g:[['野菜類'],['鱗茎類',['','根物']]]},
 {name:'らっきょう',kana:['辣韮','らっきょ'],alias:['らっきょう'],g:[['野菜類'],['鱗茎類',['','根物']]]},
 {name:'アスパラガス',kana:['アスパラ'],alias:['アスパラガス'],g:[['野菜類'],['茎野菜類']]},
 {name:'ふき',kana:['蕗'],alias:['ふき'],g:[['野菜類'],['茎野菜類'],['ふき類']]},
 {name:'えだまめ',kana:['枝豆'],alias:['えだまめ'],g:[['野菜類'],['豆類',['未成熟']]],r:[['豆類',['']]]},
 {name:'さやいんげん',kana:['いんげん','莢隠元','さや隠元'],alias:['さやいんげん'],g:[['野菜類'],['豆類',['未成熟']]],r:[['豆類',['']]]},
 {name:'さやえんどう',kana:['莢豌豆','絹さや','きぬさや'],alias:['さやえんどう'],g:[['野菜類'],['豆類',['未成熟']]],r:[['豆類',['']]]},
 {name:'グリーンピース',kana:['実えんどう','みえんどう','実豌豆'],alias:['実えんどう'],g:[['野菜類'],['豆類',['未成熟']]],r:[['豆類',['']]]},
 {name:'そらまめ',kana:['未成熟そらまめ','空豆','蚕豆'],alias:['未成熟そらまめ'],g:[['野菜類'],['豆類',['未成熟']]],r:[['豆類',['']]]},
 {name:'いちご',kana:['苺'],alias:['いちご'],g:[['野菜類']]},
 {name:'れんこん',kana:['蓮根'],alias:['れんこん'],g:[['野菜類']]},
 {name:'オクラ',alias:['オクラ'],g:[['野菜類']]},
 {name:'みょうが',kana:['茗荷'],alias:['みょうが'],g:[['野菜類']]},
 {name:'スイートコーン',kana:['とうもろこし','未成熟とうもろこし','玉蜀黍'],alias:['未成熟とうもろこし'],g:[['穀類'],['とうもろこし',['','未成熟']]]}
];
/* 括弧を考慮して読点で分ける */
function cmSplitTop(s){const out=[];let d=0,cur='';for(const ch of s){if(ch==='('){d++}else if(ch===')'){d--}
  if((ch==='、'||ch===',')&&d===0){out.push(cur);cur=''}else cur+=ch}if(cur)out.push(cur);return out.map(x=>x.trim()).filter(Boolean)}
/* 「作物名(区分、ただし、A、Bを除く)」を {base, qual:[区分], excl:[除く作物]} に分解 */
function cmParse(s){s=(s||'').normalize('NFKC').trim();const i=s.indexOf('(');
  if(i<0||!s.endsWith(')'))return{base:s,qual:[],excl:[],raw:s};
  const base=s.slice(0,i).trim(),inner=s.slice(i+1,-1);let qual=[],excl=[];
  let parts=cmSplitTop(inner),qi=parts.findIndex(p=>/^(ただし|但し)$/.test(p));
  let exParts=[];
  if(qi>=0){qual=parts.slice(0,qi);exParts=parts.slice(qi+1)}
  else if(/を除く$/.test(inner)&&!/^.*を除く.*を除く$/.test('')){exParts=parts}
  else qual=parts;
  if(exParts.length){const last=exParts.length-1;exParts[last]=exParts[last].replace(/を除く$/,'');excl=exParts}
  return{base,qual,excl,raw:s};
}
const CM_COND=/栽培|施設|露地|育苗|苗|本畑|本田|移植|直播|マルチ|水耕|軟化|普通期|早期|晩期/;
/* その区分が品目に当てはまるか（栽培条件などは当てはまるとみなし、画面に表示する） */
function cmQualOk(q,ok){if(!q.length)return !ok||ok.includes('');return q.every(x=>(ok&&ok.includes(x))||CM_COND.test(x))}
/* 作物名の要素（base＋区分）が品目に当たるか。kind: 'self'（個別作物）| 'group'（作物群）| null */
function cmHit(item,p){
  if(item.alias.includes(p.base))return 'self';
  for(const [g,ok] of item.g){if(g===p.base&&cmQualOk(p.qual,ok))return 'group'}
  for(const [g,ok] of (item.r||[])){if(g===p.base&&cmQualOk(p.qual,ok))return 'review'}
  return null}
function cmMatch(item,cropName){
  const p=cmParse(cropName);if(/等|作物一般|加害する/.test(p.base))return null;
  const kind=cmHit(item,p);if(!kind)return null;
  const note=[];
  for(const e of p.excl){const ep=cmParse(e);
    if((item.subs||[]).includes(ep.base)){note.push(ep.raw+'を除く');continue}
    if(cmHit(item,ep))return null}
  return{kind,qual:p.qual.filter(Boolean),note}}
/* 作付の品目名から対応表の品目を探す。なければ品目名そのものを個別作物として扱う */
const cmKey=t=>(t||'').normalize('NFKC').replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60)).replace(/\s/g,'');
function cmItemFor(name){const k=cmKey(name);if(!k)return null;
  const hit=CROP_ITEMS.find(it=>[it.name,...(it.kana||[]),...it.alias].some(a=>cmKey(a)===k));
  return hit||{name,alias:[(name||'').normalize('NFKC')],g:[],custom:true}}
/* 登録の適用内容のうち、その品目に使える行。個別作物の登録があればそれを優先し、作物群の行は使わない */
/* 自動判定に使う行（改訂前の作物群名の行は含めない） */
function cmRows(item,rows){const m=rows.map(r=>({r,m:cmMatch(item,r.crop)})).filter(x=>x.m&&x.m.kind!=='review');
  const self=m.filter(x=>x.m.kind==='self');return (self.length?self:m)}
/* 改訂前の作物群名での登録（要確認） */
function cmReview(item,rows){return rows.map(r=>({r,m:cmMatch(item,r.crop)})).filter(x=>x.m&&x.m.kind==='review')}
if(typeof module!=='undefined')module.exports={CROP_ITEMS,cmParse,cmMatch,cmItemFor,cmRows,cmReview};
