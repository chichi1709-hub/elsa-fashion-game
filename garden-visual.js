// Question visuals generated from Vườn kiến thức's original figure data and puzzle rows.
function gardenQuestionVisual(q){
 const v=q.visual;if(!v||v.kind!=='garden')return '';
 let slot=0;const marks=['①','②','③','④','⑤','⑥','⑦','⑧','⑨'];
 const blank=()=>'<span class="garden-blank" aria-label="Ô '+(slot+1)+'">'+(marks[slot++]||'□')+'</span>';
 const cell=(x)=>x===null?blank():x==='□'?'<span class="garden-blank">□</span>':esc(x);
 let html=v.figure?(GARDEN_FIGURES[v.figure]||''):'';
 if(v.grid){html+='<div class="garden-scroll" tabindex="0" role="region" aria-label="Bảng câu hỏi"><table class="garden-grid"><caption>'+esc(v.grid.caption)+'</caption><tbody>'+v.grid.rows.map((row,i)=>'<tr>'+row.map((x,j)=>{const tag=v.grid.axis&&(i===0||j===0)?'th':'td';return '<'+tag+(x==='×'?' class="garden-block"':x==='★'||x==='■'?' class="garden-mark"':'')+'>'+cell(x)+'</'+tag+'>'}).join('')+'</tr>').join('')+'</tbody></table></div>'}
 if(v.sequence)html+='<div class="garden-scroll" tabindex="0" role="region" aria-label="Sơ đồ tính theo mũi tên"><div class="garden-sequence">'+v.sequence.nodes.map((x,i)=>(i?'<span class="garden-arrow"><small>'+esc(v.sequence.operations[i-1])+'</small><b aria-hidden="true">→</b></span>':'')+'<span class="garden-node">'+cell(x)+'</span>').join('')+'</div></div>';
 if(v.rows){
   const rows=v.rows.map(row=>row.map(cell));const token=x=>'<span class="garden-token">'+x+'</span>';
   const rowMarkup=rs=>rs.map(row=>'<div class="garden-row">'+row.map(token).join('')+'</div>').join('');
   if(v.layout.startsWith('bond')){
      html+='<div class="garden-bond"><div class="garden-bond-root">'+token(rows[0][0])+'</div><svg class="garden-bond-lines" viewBox="0 0 160 26" aria-hidden="true"><path d="M80 0 L40 25 M80 0 L120 25" stroke="#be719a" stroke-width="2" fill="none"/></svg><div class="garden-bond-children">'+token(rows[1][0])+token(rows[2][0])+'</div></div>'+rowMarkup(rows.slice(3));
   }else if(v.layout==='vertical'){
      const size=rows[0].length-1,places=['Trăm','Chục','Đơn vị'].slice(-size);
      html+='<div class="garden-vertical" style="--digit-columns:'+size+'"><div class="garden-vrow garden-places"><span></span>'+places.map(x=>'<span>'+x+'</span>').join('')+'</div>'+rows.map((row,i)=>'<div class="garden-vrow '+(i===rows.length-1?'garden-vresult':'')+'">'+row.map(token).join('')+'</div>').join('')+'</div>';
   }else html+='<div class="'+(v.layout==='tower'?'garden-tower':'garden-horizontal')+'">'+rowMarkup(rows)+'</div>';
 }
 return '<div class="garden-visual">'+html+'</div>';
}
