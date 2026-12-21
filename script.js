(function(){
  // Approximate average annual rainfall (mm) by city
  var CITIES={'Chennai':1400,'Madurai':850,'Coimbatore':700,'Tiruchirappalli':850,'Bengaluru':970,'Hyderabad':800,'Mumbai':2400,'Delhi':800,'Kolkata':1750,'Other (enter manually)':0};
  var $=function(id){return document.getElementById(id)};
  var donut,line;
  Object.keys(CITIES).forEach(function(c){var o=document.createElement('option');o.textContent=c;$('city').appendChild(o)});
  function num(id){var v=parseFloat($(id).value);return isNaN(v)||v<0?0:v}
  function css(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}
  function fmt(n){return Math.round(n).toLocaleString('en-IN')}

  function calc(){
    var harvest=num('area')*0.0929*num('rain')*parseFloat($('roof').value)*0.9; // 1 mm on 1 m2 = 1 litre
    var demand=Math.max(1,num('people'))*135*365; // BIS 135 L/person/day
    var used=Math.min(harvest,demand);
    var pct=used/demand*100, saving=used/1000*num('rate'), setup=num('setup');
    $('lit').textContent=fmt(harvest);
    $('tank').textContent='About '+(Math.round(harvest/10000*10)/10)+' tanker loads (10,000 L each)';
    $('sav').textContent=fmt(saving);
    $('pay').textContent=saving>0?(setup<=0?'No setup cost':'Pays back in about '+(Math.round(setup/saving*10)/10)+' years'):'Enter water cost to see payback';
    $('pct').textContent=Math.round(pct)+'%';
    var tankL=Math.round(Math.max(1,num('people'))*135*10/500)*500;
    var tips=[];
    if(harvest>demand) tips.push('You can collect more than you use ('+fmt(harvest-demand)+' L extra a year). Send the surplus to a recharge pit or borewell to lift the groundwater.');
    else if(pct<30) tips.push('Rainwater covers a small share of your need. Use it for gardening, washing and flushing, and add a recharge pit to help groundwater.');
    else tips.push('Rainwater can cover a good share of your yearly need. Store it and use it first, so you buy less tanker water.');
    tips.push('Thumb rule for storage: a tank of about '+fmt(tankL)+' L holds 10 days of household use.');
    tips.push('Fit a first-flush diverter and a mesh filter at the downpipe so the stored water stays clean.');
    tips.push('Clean the roof and gutters before the monsoon and keep the tank covered to stop mosquitoes. Do not drink the water unless it is filtered and treated.');
    $('tips').innerHTML=tips.map(function(t){return '<p class="tip">'+t+'</p>'}).join('');
    draw(used,demand-used,saving,setup);
  }

  function draw(used,rest,saving,setup){
    var ink=css('--ink'),line_=css('--line'),acc=css('--accent'),surf=css('--panel');
    Chart.defaults.color=ink;Chart.defaults.font.family="'Manrope',system-ui,sans-serif";
    if(donut)donut.destroy();
    donut=new Chart($('donut'),{type:'doughnut',data:{labels:['From rainwater','From other supply'],datasets:[{data:used+rest>0?[used,rest]:[0,1],backgroundColor:['#2f9fd6','#8fa7b8'],borderColor:surf,borderWidth:3}]},
      options:{maintainAspectRatio:false,cutout:'62%',plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:function(c){return c.label+': '+fmt(c.parsed)+' L'}}}}}});
    var labels=[],data=[];
    for(var y=0;y<=10;y++){labels.push('Yr '+y);data.push(Math.round(saving*y-setup))}
    if(line)line.destroy();
    line=new Chart($('line'),{type:'line',data:{labels:labels,datasets:[{label:'Net savings',data:data,borderColor:acc,backgroundColor:acc,tension:.2,pointRadius:3,fill:false}]},
      options:{maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:function(c){return '₹'+fmt(c.parsed.y)}}}},scales:{x:{grid:{display:false}},y:{grid:{color:line_},ticks:{callback:function(v){return '₹'+fmt(v)}}}}}});
  }

  $('city').addEventListener('change',function(){var r=CITIES[$('city').value];if(r)$('rain').value=r;calc()});
  ['rain','area','roof','people','rate','setup'].forEach(function(id){$(id).addEventListener('input',calc)});
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',calc);
  calc();
})();