import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';

import Vaccineproduction  from './vaccineproduction.js';
import Map  from './map.js';

export default function Ward(i) {
  const [Province, sProvince] = useState("")
  const [District, sDistrict] = useState("")
  const [Const, sConst] = useState("")
  const [Ward, sWard] = useState("")
  const [w, setw] = useState()

  
   const R_prov = useRef("")
   const R_dist = useRef("")
   const R_const = useRef("")
   const R_ward = useRef("")


   const prov1 = useRef("")
   const prov2 = useRef("")
   const prov3 = useRef("")
   const prov4 = useRef("")
   const prov5 = useRef("")
   const prov6 = useRef("")
   const prov7 = useRef("")
   const prov8 = useRef("")
   const prov9 = useRef("")
   const prov10 = useRef("")
   const prov11 = useRef("")

   
   const const1 = useRef("")
   const const2 = useRef("")
   const const3 = useRef("")
   const const4 = useRef("")
   const const5 = useRef("")
   const const6 = useRef("")
   const const7 = useRef("")
   const const8 = useRef("")
   const const9 = useRef("")
   const const10 = useRef("")
   const const11 = useRef("")
   const const12 = useRef("")
   const const13 = useRef("")
   const const14 = useRef("")
   const const15 = useRef("")
   const const16 = useRef("")
   const const17 = useRef("")
   const const18 = useRef("")
   const const19 = useRef("")
   const const20 = useRef("")
   const const21 = useRef("")
   const const22 = useRef("")
   const const23 = useRef("")
   const const24 = useRef("")
   const const25 = useRef("")
   const const26 = useRef("")
   const const27 = useRef("")
   const const28 = useRef("")
   const const29 = useRef("")
   const const30 = useRef("")
   const const31 = useRef("")
   const const32 = useRef("")
   const const33 = useRef("")
   const const34 = useRef("")
   const const35 = useRef("")
   const const36 = useRef("")
   const const37 = useRef("")
   const const38 = useRef("")
   const const39 = useRef("")
   const const40 = useRef("")
   const const41 = useRef("")
   const const42 = useRef("")
   const const43 = useRef("")
   const const44 = useRef("")
   const const45 = useRef("")
   const const46 = useRef("")
   const const47 = useRef("")
   const const48 = useRef("")
   const const49 = useRef("")
   const const50 = useRef("")
   const const51 = useRef("")
   const const52 = useRef("")
   const const53 = useRef("")
   const const54 = useRef("")
   const const55 = useRef("")
   const const56 = useRef("")
   const const57 = useRef("")
   const const58 = useRef("")
   const const59 = useRef("")
   const const60 = useRef("")
   const const61 = useRef("")
   const const62 = useRef("")
   const const63 = useRef("")
   const const64 = useRef("")
   const const65 = useRef("")
   const const66 = useRef("")
   const const67 = useRef("")
   const const68 = useRef("")
   const const69 = useRef("")
   const const70 = useRef("")
   const const71 = useRef("")
   const const72 = useRef("")
   const const73 = useRef("")
   const const74 = useRef("")
   const const75 = useRef("")
   const const76 = useRef("")
   const const78 = useRef("")
   const const79 = useRef("")
   const const80 = useRef("")
   const const81 = useRef("")
   const const82 = useRef("")
   const const83 = useRef("")
   const const84 = useRef("")
   const const85 = useRef("")
   const const86 = useRef("")
   const const87 = useRef("")
   const const88 = useRef("")
   const const89 = useRef("")
   const const90 = useRef("")
   const const91 = useRef("")
   const const92 = useRef("")
   const const93 = useRef("")
   const const94 = useRef("")
   const const95 = useRef("")
   const const96 = useRef("")
   const const97 = useRef("")
   const const98 = useRef("")
   const const99 = useRef("")
   const const100 = useRef("")
   const const101 = useRef("")
   const const102 = useRef("")
   const const103 = useRef("")
   const const104 = useRef("")
   const const105 = useRef("")
   const const106 = useRef("")
   const const107 = useRef("")
   const const108 = useRef("")
   const const109 = useRef("")
   const const110 = useRef("")
   const const111 = useRef("")

   
   const ward1 = useRef("")
   const ward2 = useRef("")
   const ward3 = useRef("")
   const ward4 = useRef("")
   const ward5 = useRef("")
   const ward6 = useRef("")
   const ward7 = useRef("")
   const ward8 = useRef("")
   const ward9 = useRef("")
   const ward10 = useRef("")
   const ward11 = useRef("")
   const ward12 = useRef("")
   const ward13 = useRef("")
   const ward14 = useRef("")
   const ward15 = useRef("")
   const ward16 = useRef("")
   const ward17 = useRef("")
   const ward18 = useRef("")
   const ward19 = useRef("")
   const ward20 = useRef("")
   const ward21 = useRef("")
   const ward22 = useRef("")
   const ward23 = useRef("")
   const ward24 = useRef("")
   const ward25 = useRef("")
   const ward26 = useRef("")
   const ward27 = useRef("")
   const ward28 = useRef("")
   const ward29 = useRef("")
   const ward30 = useRef("")
   const ward31 = useRef("")
   const ward32 = useRef("")
   const ward33 = useRef("")
   const ward34 = useRef("")
   const ward35 = useRef("")
   const ward36 = useRef("")
   const ward37 = useRef("")
   const ward38 = useRef("")
   const ward39 = useRef("")
   const ward40 = useRef("")
   const ward41 = useRef("")
   const ward42 = useRef("")
   const ward43 = useRef("")
   const ward44 = useRef("")
   const ward45 = useRef("")
   const ward46 = useRef("")
   const ward47 = useRef("")
   const ward48 = useRef("")
   const ward49 = useRef("")
   const ward50 = useRef("")
   const ward51 = useRef("")
   const ward52 = useRef("")
   const ward53 = useRef("")
   const ward54 = useRef("")
   const ward55 = useRef("")
   const ward56 = useRef("")
   const ward57 = useRef("")
   const ward58 = useRef("")
   const ward59 = useRef("")
   const ward60 = useRef("")
   const ward61 = useRef("")
   const ward62 = useRef("")
   const ward63 = useRef("")
   const ward64 = useRef("")
   const ward65 = useRef("")
   const ward66 = useRef("")
   const ward67 = useRef("")
   const ward68 = useRef("")
   const ward69 = useRef("")
   const ward70 = useRef("")
   const ward71 = useRef("")
   const ward72 = useRef("")
   const ward73 = useRef("")
   const ward74 = useRef("")
   const ward75 = useRef("")
   const ward76 = useRef("")
   const ward77 = useRef("")
   const ward78 = useRef("")
   const ward79 = useRef("")
   const ward80 = useRef("")
   const ward81 = useRef("")
   const ward82 = useRef("")
   const ward83 = useRef("")
   const ward84 = useRef("")
   const ward85 = useRef("")
   const ward86 = useRef("")
   const ward87 = useRef("")
   const ward88 = useRef("")
   const ward89 = useRef("")
   const ward90 = useRef("")
   const ward91 = useRef("")
   const ward92 = useRef("")
   const ward93 = useRef("")
   const ward94 = useRef("")
   const ward95 = useRef("")
   const ward96 = useRef("")
   const ward97 = useRef("")
   const ward98 = useRef("")
   const ward99 = useRef("")
   const ward100 = useRef("")
   const ward101 = useRef("")
   const ward102 = useRef("")
   const ward103 = useRef("")
   const ward104 = useRef("")
   const ward105 = useRef("")
   const ward106 = useRef("")
   const ward107 = useRef("")
   const ward108 = useRef("")
   const ward109 = useRef("")
   const ward110 = useRef("")
   const ward111 = useRef("")
   const ward112 = useRef("")
   const ward113 = useRef("")
   const ward114 = useRef("")
   const ward115 = useRef("")
   const ward116 = useRef("")
   const ward117 = useRef("")
   const ward118 = useRef("")
   const ward119 = useRef("")
   const ward120 = useRef("")
   const ward121 = useRef("")
   const ward122 = useRef("")
   const ward123 = useRef("")
   const ward124 = useRef("")
   const ward125 = useRef("")
   const ward126 = useRef("")
   const ward127 = useRef("")
   const ward128 = useRef("")
   const ward129 = useRef("")
   const ward130 = useRef("")
   const ward131 = useRef("")
   const ward132 = useRef("")
   const ward133 = useRef("")
   const ward134 = useRef("")
   const ward135 = useRef("")
   const ward136 = useRef("")
   const ward137 = useRef("")
   const ward138 = useRef("")
   const ward139 = useRef("")
   const ward140 = useRef("")
   const ward141 = useRef("")
   const ward142 = useRef("")

  function clearpos(){
    sConst("");sWard("");sDistrict("");sProvince("");setw("")
  }

  function cler_prov() {
   prov1.current.value = ""
  }

  function clr_dst(params) {
   prov2.current.value = ""
   prov3.current.value = ""
   prov4.current.value = ""
   prov5.current.value = ""
   prov6.current.value = ""
   prov7.current.value = ""
   prov8.current.value = ""
   prov9.current.value = ""
   prov10.current.value = ""
   prov11.current.value = ""
  }

  function clr_cos() {
   const1.current.value = ""
   const2.current.value = ""
   const3.current.value = ""
   const4.current.value = ""
   const5.current.value = ""
   const6.current.value = ""
   const7.current.value = ""
   const8.current.value = ""
   const9.current.value = ""
   const10.current.value = ""
   const11.current.value = ""
   const12.current.value = ""
   const13.current.value = ""
   const14.current.value = ""
   const15.current.value = ""
   const16.current.value = ""
   const17.current.value = ""
   const18.current.value = ""
   const19.current.value = ""
   const20.current.value = ""
   const21.current.value = ""
   const22.current.value = ""
   const23.current.value = ""
   const24.current.value = ""
   const25.current.value = ""
   const26.current.value = ""
   const27.current.value = ""
   const28.current.value = ""
   const29.current.value = ""
   const30.current.value = ""
   const31.current.value = ""
   const32.current.value = ""
   const33.current.value = ""
   const34.current.value = ""
   const35.current.value = ""
   const36.current.value = ""
   const37.current.value = ""
   const38.current.value = ""
   const39.current.value = ""
   const40.current.value = ""
   const41.current.value = ""
   const43.current.value = ""
   const44.current.value = ""
   const45.current.value = ""
   const46.current.value = ""
   const47.current.value = ""
   const48.current.value = ""
   const49.current.value = ""
   const50.current.value = ""
   const51.current.value = ""
   const52.current.value = ""
   const53.current.value = ""
   const54.current.value = ""
   const55.current.value = ""
   const56.current.value = ""
   const57.current.value = ""
   const58.current.value = ""
   const59.current.value = ""
   const60.current.value = ""
   const61.current.value = ""
   const62.current.value = ""
   const63.current.value = ""
   const64.current.value = ""
   const65.current.value = ""
   const66.current.value = ""
   const67.current.value = ""
   const68.current.value = ""
   const69.current.value = ""
   const70.current.value = ""
   const71.current.value = ""
   const72.current.value = ""
   const73.current.value = ""
   const74.current.value = ""
   const75.current.value = ""
   const76.current.value = ""
   const78.current.value = ""
   const79.current.value = ""
   const80.current.value = ""
   const81.current.value = ""
   const82.current.value = ""
   const83.current.value = ""
   const84.current.value = ""
   const85.current.value = ""
   const86.current.value = ""
   const87.current.value = ""
   const88.current.value = ""
   const89.current.value = ""
   const90.current.value = ""
   const91.current.value = ""
   const92.current.value = ""
   const93.current.value = ""
   const94.current.value = ""
   const95.current.value = ""
   const96.current.value = ""
   const97.current.value = ""
   const98.current.value = ""
   const99.current.value = ""
   const100.current.value = ""
   const101.current.value = ""
   const102.current.value = ""
   const103.current.value = ""
   const104.current.value = ""
   const105.current.value = ""
   const106.current.value = ""
   const107.current.value = ""
   const108.current.value = ""
   const109.current.value = ""
   const110.current.value = ""
   const111.current.value = ""
  }
  function clr_wrd() {
    
   ward1.current.value = ""
   ward2.current.value = ""
   ward3.current.value = ""
   ward4.current.value = ""
   ward5.current.value = ""
   ward6.current.value = ""
   ward7.current.value = ""
   ward8.current.value = ""
   ward9.current.value = ""
   ward10.current.value = ""
   ward11.current.value = ""
   ward12.current.value = ""
   ward13.current.value = ""
   ward14.current.value = ""
   ward15.current.value = ""
   ward16.current.value = ""
   ward17.current.value = ""
   ward18.current.value = ""
   ward19.current.value = ""
   ward20.current.value = ""
   ward21.current.value = ""
   ward22.current.value = ""
   ward23.current.value = ""
   ward24.current.value = ""
   ward25.current.value = ""
   ward26.current.value = ""
   ward27.current.value = ""
   ward28.current.value = ""
   ward29.current.value = ""
   ward30.current.value = ""
   ward31.current.value = ""
   ward32.current.value = ""
   ward33.current.value = ""
   ward34.current.value = ""
   ward35.current.value = ""
   ward36.current.value = ""
   ward37.current.value = ""
   ward38.current.value = ""
   ward39.current.value = ""
   ward40.current.value = ""
   ward41.current.value = ""
   ward42.current.value = ""
   ward43.current.value = ""
   ward44.current.value = ""
   ward45.current.value = ""
   ward46.current.value = ""
   ward47.current.value = ""
   ward48.current.value = ""
   ward49.current.value = ""
   ward50.current.value = ""
   ward51.current.value = ""
   ward52.current.value = ""
   ward53.current.value = ""
   ward54.current.value = ""
   ward55.current.value = ""
   ward56.current.value = ""
   ward57.current.value = ""
   ward58.current.value = ""
   ward59.current.value = ""
   ward60.current.value = ""
   ward61.current.value = ""
   ward62.current.value = ""
   ward63.current.value = ""
   ward64.current.value = ""
   ward65.current.value = ""
   ward66.current.value = ""
   ward67.current.value = ""
   ward68.current.value = ""
   ward69.current.value = ""
   ward70.current.value = ""
   ward71.current.value = ""
   ward72.current.value = ""
   ward73.current.value = ""
   ward74.current.value = ""
   ward75.current.value = ""
   ward76.current.value = ""
   ward77.current.value = ""
   ward78.current.value = ""
   ward79.current.value = ""
   ward80.current.value = ""
   ward81.current.value = ""
   ward82.current.value = ""
   ward83.current.value = ""
   ward84.current.value = ""
   ward85.current.value = ""
   ward86.current.value = ""
   ward87.current.value = ""
   ward88.current.value = ""
   ward89.current.value = ""
   ward90.current.value = ""
   ward91.current.value = ""
   ward92.current.value = ""
   ward93.current.value = ""
   ward94.current.value = ""
   ward95.current.value = ""
   ward96.current.value = ""
   ward97.current.value = ""
   ward98.current.value = ""
   ward99.current.value = ""
   ward100.current.value = ""
   ward101.current.value = ""
   ward102.current.value = ""
   ward103.current.value = ""
   ward104.current.value = ""
   ward105.current.value = ""
   ward106.current.value = ""
   ward107.current.value = ""
   ward108.current.value = ""
   ward109.current.value = ""
   ward110.current.value = ""
   ward111.current.value = ""
   ward112.current.value = ""
   ward113.current.value = ""
   ward114.current.value = ""
   ward115.current.value = ""
   ward116.current.value = ""
   ward117.current.value = ""
   ward118.current.value = ""
   ward119.current.value = ""
   ward120.current.value = ""
   ward121.current.value = ""
   ward122.current.value = ""
   ward123.current.value = ""
   ward124.current.value = ""
   ward125.current.value = ""
   ward126.current.value = ""
   ward127.current.value = ""
   ward128.current.value = ""
   ward129.current.value = ""
   ward130.current.value = ""
   ward131.current.value = ""
   ward132.current.value = ""
   ward133.current.value = ""
   ward134.current.value = ""
   ward135.current.value = ""
   ward136.current.value = ""
   ward137.current.value = ""
   ward138.current.value = ""
   ward139.current.value = ""
   ward140.current.value = ""
   ward141.current.value = ""
   ward142.current.value = ""
  }
    function pset(i) { if(i===Province){return({display:"block"})}else{return({display:"none"})} }
    function dset(i) { if(i===District){return({display:"block"})}else{return({display:"none"})} }
    function cset(i) { if(i===Const){return({display:"block"})}else{return({display:"none"})} }
    function wset(i) { if(i===Ward){return({display:"block"})}else{return({display:"none"})} }



  return (
    <div>
       <div ref={i.clear_w} onClick={e=> {cler_prov();clr_cos();clr_wrd();clr_dst();sProvince("");sDistrict("");sConst("");sWard("")} } ></div> 
  <div>
    <div style={{fontSize:"12px"}} >Select Province</div>
  <select id="form_pulldown"  ref={prov1} onChange={e=> {i.pro(e.currentTarget.value);i.dist("");i.con("");i.wa("");sDistrict(e.currentTarget.value);sConst("");sWard("");clr_dst();clr_cos();clr_wrd()}}>
  <option value="" >Select Province</option>
  <option value="CENTRAL" >CENTRAL</option>
  <option value="COPPERBELT" >COPPERBELT</option>
  <option value="EASTERN" >EASTERN</option>
  <option value="LUAPULA" >LUAPULA</option>
  <option value="LUSAKA" >LUSAKA</option>
  <option value="MUCHINGA" >MUCHINGA</option>
  <option value="NORTHERN" >NORTHERN</option>
  <option value="NORTHWESTERN" >NORTHWESTERN</option>
  <option value="SOUTHERN" >SOUTHERN</option>
  <option value="WESTERN" >WESTERN</option>
  </select></div>

  


{/*CENTRAL District*/}
<div style={dset("CENTRAL")} >
<select id="form_pulldown" ref={prov2}  style={dset("CENTRAL")} onChange={e=> {i.dist(e.currentTarget.value);i.con("");i.wa("");clr_cos();clr_wrd();sConst(e.currentTarget.value);sWard("")}}>
<option value="" >Select District</option>
<option value="ITEZHI" >ITEZHI</option>
<option value="CHIBOMBO" >CHIBOMBO</option>
<option value="CHISAMBA" >CHISAMBA</option>
<option value="CHITAMBO" >CHITAMBO</option>
<option value="KABWE" >KABWE</option>
<option value="KAPIRI MPOSHI" >KAPIRI MPOSHI</option>
<option value="LUANO" >LUANO</option>
<option value="MKUSHI" >MKUSHI</option>
<option value="MUMBWA" >MUMBWA</option>
<option value="NGABWE" >NGABWE</option>
<option value="SERENJE" >SERENJE</option>
<option value="SHIBUYUNJI" >SHIBUYUNJI</option>
</select></div>

  
{/*COPPERBELT District*/}
<div sstyle={dset("COPPERBELT")}>
<select id="form_pulldown" ref={prov3} style={dset("COPPERBELT")} onChange={e=> {i.dist(e.currentTarget.value);i.con("");i.wa("");clr_cos();clr_wrd();sConst(e.currentTarget.value);sWard("")}}>
<option value="" >Select District</option>
<option value="CHILILABOMBWE" >CHILILABOMBWE</option>
<option value="CHINGOLA" >CHINGOLA</option>
<option value="KALULUSHI" >KALULUSHI</option>
<option value="KITWE" >KITWE</option>
<option value="LUANSHYA" >LUANSHYA</option>
<option value="LUFWANYAMA" >LUFWANYAMA</option>
<option value="MASAITI" >MASAITI</option>
<option value="MPONGWE" >MPONGWE</option>
<option value="MUFULIRA" >MUFULIRA</option>
<option value="NDOLA" >NDOLA</option>
</select></div>

  
{/*EASTERN District*/}
<div style={dset("EASTERN")}>
<select id="form_pulldown"  ref={prov4} style={dset("EASTERN")} onChange={e=> {i.dist(e.currentTarget.value);i.con("");i.wa("");clr_cos();clr_wrd();sConst(e.currentTarget.value);sWard("")}}>
<option value="" >Select District</option>
<option value="CHADIZA" >CHADIZA</option>
<option value="CHAMA" >CHAMA</option>
<option value="CHASEFU" >CHASEFU</option>
<option value="CHIPANGALI" >CHIPANGALI</option>
<option value="CHIPATA" >CHIPATA</option>
<option value="KASENENGWA" >KASENENGWA</option>
<option value="KATETE" >KATETE</option>
<option value="LUMEZI" >LUMEZI</option>
<option value="LUNDAZI" >LUNDAZI</option>
<option value="LUSANGAZI" >LUSANGAZI</option>
<option value="MAMBWE" >MAMBWE</option>
<option value="NYIMBA" >NYIMBA</option>
<option value="PETAUKE" >PETAUKE</option>
<option value="SINDA" >SINDA</option>
<option value="VUBWI" >VUBWI</option>
</select></div>

  
{/*LUAPULA District*/}
<div style={dset("LUAPULA")}>
<select id="form_pulldown"  ref={prov5} style={dset("LUAPULA")} onChange={e=> {i.dist(e.currentTarget.value);i.con("");i.wa("");clr_cos();clr_wrd();sConst(e.currentTarget.value);sWard("")}}>
<option value="" >Select District</option>
<option value="CHEMBE" >CHEMBE</option>
<option value="CHIENGE" >CHIENGE</option>
<option value="CHIFUNABULI" >CHIFUNABULI</option>
<option value="CHIPILI" >CHIPILI</option>
<option value="KAWAMBWA" >KAWAMBWA</option>
<option value="LUNGA" >LUNGA</option>
<option value="MANSA" >MANSA</option>
<option value="MILENGE" >MILENGE</option>
<option value="MWANSABOMBWE" >MWANSABOMBWE</option>
<option value="MWENSE" >MWENSE</option>
<option value="NCHELENGE" >NCHELENGE</option>
<option value="SAMFYA" >SAMFYA</option>
</select></div>

  
{/*LUSAKA District*/}
<div style={dset("LUSAKA")}>
<select id="form_pulldown"  ref={prov6} style={dset("LUSAKA")} onChange={e=> {i.dist(e.currentTarget.value);i.con("");i.wa("");clr_cos();clr_wrd();sConst(e.currentTarget.value);sWard("")}}>
<option value="" >Select District</option>
<option value="CHILANGA" >CHILANGA</option>
<option value="CHONGWE" >CHONGWE</option>
<option value="KAFUE" >KAFUE</option>
<option value="LUANGWA" >LUANGWA</option>
<option value="LUSAKA" >LUSAKA</option>
<option value="RUFUNSA" >RUFUNSA</option>
</select></div>

  
{/*MUCHINGA District*/}
<div  style={dset("MUCHINGA")}>
<select id="form_pulldown"  ref={prov7} style={dset("MUCHINGA")} onChange={e=> {i.dist(e.currentTarget.value);i.con("");i.wa("");clr_cos();clr_wrd();sConst(e.currentTarget.value);sWard("")}}>
<option value="" >Select District</option>
<option value="CHINSALI" >CHINSALI</option>
<option value="ISOKA" >ISOKA</option>
<option value="KANCHIBIYA" >KANCHIBIYA</option>
<option value="LAVUSHIMANDA" >LAVUSHIMANDA</option>
<option value="MAFINGA" >MAFINGA</option>
<option value="MPIKA" >MPIKA</option>
<option value="NAKONDE" >NAKONDE</option>
<option value="SHIWANG'ANDU" >SHIWANG'ANDU</option>
</select></div>

  
{/*NORTHERN District*/}
<div style={dset("NORTHERN")}>
<select id="form_pulldown"  ref={prov8} style={dset("NORTHERN")} onChange={e=> {i.dist(e.currentTarget.value);i.con("");i.wa("");clr_cos();clr_wrd();sConst(e.currentTarget.value);sWard("")}}>
<option value="" >Select District</option>
<option value="CHILUBI" >CHILUBI</option>
<option value="KASAMA" >KASAMA</option>
<option value="LUNTE" >LUNTE</option>
<option value="LUPOSOSHI" >LUPOSOSHI</option>
<option value="LUWINGU" >LUWINGU</option>
<option value="MBALA" >MBALA</option>
<option value="MPOROKOSO" >MPOROKOSO</option>
<option value="MPULUNGU" >MPULUNGU</option>
<option value="MUNGWI" >MUNGWI</option>
<option value="NSAMA" >NSAMA</option>
<option value="SENGA HILL" >SENGA HILL</option>
</select></div>

  
{/*NORTHWESTERN District*/}
<div style={dset("NORTHWESTERN")}>
<select id="form_pulldown"  ref={prov9} style={dset("NORTHWESTERN")} onChange={e=> {i.dist(e.currentTarget.value);i.con("");i.wa("");clr_cos();clr_wrd();sConst(e.currentTarget.value);sWard("")}}>
<option value="" >Select District</option>
<option value="CHAVUMA" >CHAVUMA</option>
<option value="IKELENGE" >IKELENGE</option>
<option value="KABOMPO" >KABOMPO</option>
<option value="KALUMBILA" >KALUMBILA</option>
<option value="KASEMPA" >KASEMPA</option>
<option value="MANYINGA" >MANYINGA</option>
<option value="MUFUMBWE" >MUFUMBWE</option>
<option value="MUSHINDAMO" >MUSHINDAMO</option>
<option value="MWINILUNGA" >MWINILUNGA</option>
<option value="SOLWEZI" >SOLWEZI</option>
<option value="ZAMBEZI" >ZAMBEZI</option>
</select></div>

  
{/*SOUTHERN District*/}
<div style={dset("SOUTHERN")}>
<select id="form_pulldown"  ref={prov10} style={dset("SOUTHERN")} onChange={e=> {i.dist(e.currentTarget.value);i.con("");i.wa("");clr_cos();clr_wrd();sConst(e.currentTarget.value);sWard("")}}>
                        <option value="" >Select District</option>
<option value="CHIKANKATA" >CHIKANKATA</option>
<option value="CHIRUNDU" >CHIRUNDU</option>
<option value="CHOMA" >CHOMA</option>
<option value="GWEMBE" >GWEMBE</option>
<option value="ITEZHI TEZHI" >ITEZHI TEZHI</option>
<option value="ITEZHI TEZHI" >ITEZHI TEZHI</option>
<option value="KALOMO" >KALOMO</option>
<option value="KAZUNGULA" >KAZUNGULA</option>
<option value="LIVINGSTONE" >LIVINGSTONE</option>
<option value="MAZABUKA" >MAZABUKA</option>
<option value="MONZE" >MONZE</option>
<option value="NAMWALA" >NAMWALA</option>
<option value="PEMBA" >PEMBA</option>
<option value="SIAVONGA" >SIAVONGA</option>
<option value="SINAZONGWE" >SINAZONGWE</option>
<option value="ZIMBA" >ZIMBA</option>
</select></div>

  
{/*WESTERN District*/}
<div style={dset("WESTERN")}>
<select id="form_pulldown"  ref={prov11} style={dset("WESTERN")} onChange={e=> {i.dist(e.currentTarget.value);i.con("");i.wa("");clr_cos();clr_wrd();sConst(e.currentTarget.value);sWard("")}}>
<option value="" >Select District</option>
<option value="KALABO" >KALABO</option>
<option value="KAOMA" >KAOMA</option>
<option value="LIMULUNGA" >LIMULUNGA</option>
<option value="LUAMPA" >LUAMPA</option>
<option value="LUKULU" >LUKULU</option>
<option value="MITETE" >MITETE</option>
<option value="MONGU" >MONGU</option>
<option value="MULOBEZI" >MULOBEZI</option>
<option value="MWANDI" >MWANDI</option>
<option value="NALOLO" >NALOLO</option>
<option value="NKEYEMA" >NKEYEMA</option>
<option value="SENANGA" >SENANGA</option>
<option value="SESHEKE" >SESHEKE</option>
<option value="SHANG'OMBO" >SHANG'OMBO</option>
<option value="SIKONGO" >SIKONGO</option>
<option value="SIOMA" >SIOMA</option>
</select></div>

<div style={cset("CHIBOMBO")}>
  <select id="form_pulldown" ref={const1} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KATUBA" >KATUBA</option>
</select></div>

<div style={cset("CHISAMBA")}>
<select id="form_pulldown" ref={const2} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHISAMBA" >CHISAMBA</option>
</select></div>

<div style={cset("CHITAMBO")}>
<select id="form_pulldown"  ref={const3} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHITAMBO" >CHITAMBO</option>
</select></div>

<div style={cset("KABWE")}>
  <select id="form_pulldown"  ref={const4} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="BWACHA" >BWACHA</option>
<option value="KABWE CENTRAL" >KABWE CENTRAL</option>
</select></div>

<div style={cset("KAPIRI MPOSHI")}>
  <select id="form_pulldown"  ref={const5} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KAPIRI MPOSHI" >KAPIRI MPOSHI</option>
</select></div>
<div style={cset("LUANO")}>
  <select id="form_pulldown"  ref={const6} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MKUSHI SOUTH" >MKUSHI SOUTH</option>
</select></div>
<div style={cset("MKUSHI")}>
  <select id="form_pulldown"  ref={const7} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MKUSHI NORTH" >MKUSHI NORTH</option>
</select></div>
<div style={cset("MUMBWA")}>
  <select id="form_pulldown"  ref={const8} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MUMBWA" >MUMBWA</option>
</select></div>
<div style={cset("NGABWE")}>
  <select id="form_pulldown"  ref={const9} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUFUBU" >LUFUBU</option>
</select></div>
<div style={cset("SERENJE")}>
  <select id="form_pulldown"  ref={const10} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MUCHINGA" >MUCHINGA</option>
<option value="SERENJE" >SERENJE</option>
</select></div>
<div style={cset("SHIBUYUNJI")}>
  <select id="form_pulldown"  ref={const11} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MWEMBEZHI" >MWEMBEZHI</option>
</select></div>
<div style={cset("CHILILABOMBWE")}>
  <select id="form_pulldown"  ref={const12} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHILILABOMBWE" >CHILILABOMBWE</option>
</select></div>
<div style={cset("Chingola")}>
  <select id="form_pulldown"  ref={const13} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHINGOLA" >CHINGOLA</option>
<option value="NCHANGA" >NCHANGA</option>
</select></div>
<div style={cset("KALULUSHI")}>
  <select id="form_pulldown"  ref={const14} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CENTRAL" >KALULUSHI</option>
</select></div>
<div style={cset("KITWE")}>
  <select id="form_pulldown"  ref={const15} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHIMWEMWE" >CHIMWEMWE</option>
<option value="KAMFINSA" >KAMFINSA</option>
<option value="KWACHA" >KWACHA</option>
<option value="NKANA" >NKANA</option>
<option value="WUSAKILE" >WUSAKILE</option>
</select></div>
<div style={cset("LUANSHYA")}>
  <select id="form_pulldown"  ref={const16} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUANSHYA" >LUANSHYA</option>
<option value="ROAN" >ROAN</option>
</select></div>
<div style={cset("LUFWANYAMA")}>
  <select id="form_pulldown"  ref={const17} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUFWANYAMA" >LUFWANYAMA</option>
</select></div>
<div style={cset("MASAITI")}>
  
<select id="form_pulldown"  ref={const18} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KAFULAFUTA" >KAFULAFUTA</option>
<option value="MASAITI" >MASAITI</option>
</select></div>
<div style={cset("MPONGWE")}>
  <select id="form_pulldown"  ref={const19} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MPONGWE CENTRA" >MPONGWE CENTRAL</option>
</select></div>
<div style={cset("MUFULIRA")}>
  <select id="form_pulldown"  ref={const20} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KANKOYO" >KANKOYO</option>
<option value="KANTANSHI" >KANTANSHI</option>
<option value="MUFULIRA" >MUFULIRA</option>
</select></div>
<div style={cset("NDOLA")}>
  <select id="form_pulldown"  ref={const21} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="BWANA MKUBWA" >BWANA MKUBWA</option>
<option value="CHIFUBU" >CHIFUBU</option>
<option value="KABUSHI" >KABUSHI</option>
<option value="NDOLA CENTRAL" >NDOLA CENTRAL</option>
</select></div>
<div style={cset("CHADIZA")}>
  <select id="form_pulldown"  ref={const22} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHADIZA" >CHADIZA</option>
</select></div>
<div style={cset("CHAMA")}>
  <select id="form_pulldown"  ref={const23} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHAMA NORTH" >CHAMA NORTH</option>
<option value="CHAMA SOUTH" >CHAMA SOUTH</option>
</select></div>
<div style={cset("CHASEFU")}>
  <select id="form_pulldown"  ref={const24} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHASEFU" >CHASEFU</option>
</select></div>
<div style={cset("CHIPANGALI")}>
  <select id="form_pulldown"  ref={const25} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHIPANGALI" >CHIPANGALI</option>
</select></div>
<div style={cset("CHIPATA")}>
  <select id="form_pulldown"  ref={const26} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHIPATA CENTRAL" >CHIPATA CENTRAL</option>
<option value="LUANGENI" >LUANGENI</option>
</select></div>
<div style={cset("KASENENGWA")}>
  <select id="form_pulldown"  ref={const27} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CENTRAL" >KASENENGWA</option>
</select></div>
<div style={cset("KATETE")}>
  <select id="form_pulldown" ref={const28} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MILANZI" >MILANZI</option>
<option value="MKAIKA" >MKAIKA</option>
</select></div>
<div style={cset("LUMEZI")}>
  <select id="form_pulldown" ref={const29} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUMEZI" >LUMEZI</option>
</select></div>
<div style={cset("LUNDAZI")}>
  <select id="form_pulldown" ref={const30} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUNDAZI" >LUNDAZI</option>
</select></div>
<div style={cset("LUSANGAZI")}>
  <select id="form_pulldown" ref={const30} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MSANZALA" >MSANZALA</option>
<option value="MALAMBO" >MALAMBO</option>
</select></div>
<div style={cset("MAMBWE")}>
  <select id="form_pulldown" ref={const31} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="NGABWE" >NGABWE</option>
</select></div>
<div style={cset("NYIMBA")}>
  <select id="form_pulldown" ref={const32} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="NYIMBA" >NYIMBA</option>
</select></div>
<div style={cset("PETAUKE")}>
  <select id="form_pulldown" ref={const33} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KAUMBWE" >KAUMBWE</option>
<option value="PETAUKE" >PETAUKE</option>
</select></div>
<div style={cset("SINDA")}>
  <select id="form_pulldown" ref={const34} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KAPOCHE" >KAPOCHE</option>
<option value="SINDA" >SINDA</option>
</select></div>
<div style={cset("VUBWI")}>
  <select id="form_pulldown" ref={const35} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="NGABWE" >NGABWE</option>
</select></div>
<div style={cset("CHEMBE")}>
  
<select id="form_pulldown" ref={const36} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHEMBE" >CHEMBE</option>
</select></div>
<div style={cset("CHIFUNABULI")}>
  
<select id="form_pulldown" ref={const37} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHIFUNABULI" >CHIFUNABULI</option>
</select></div>
<div style={cset("CHIPILI")}>
  
<select id="form_pulldown" ref={const38} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHIPILI" >CHIPILI</option>
</select></div>
<div style={cset("KAWAMBWA")}>
  
<select id="form_pulldown" ref={const39} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KAWAMBWA" >KAWAMBWA</option>
<option value="PAMBASHE" >PAMBASHE</option>
</select></div>
<div style={cset("LUAPULA")}>
  
<select id="form_pulldown" ref={const40} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUAPULA" >LUAPULA</option>
</select></div>
<div style={cset("MANSA")}>
  
<select id="form_pulldown" ref={const41} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="BAHATI" >BAHATI</option>
<option value="MANSA CENTRAL" >MANSA CENTRAL</option>
</select></div>
<div style={cset("MILENGE")}>
  
<select id="form_pulldown" ref={const42} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MILENGE" >MILENGE</option>
</select></div>
<div style={cset("MWANSABOMBWE")}>
  
<select id="form_pulldown" ref={const43} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MWANSABOMBWE" >MWANSABOMBWE</option>
</select></div>
<div style={cset("MWENSE")}> 
  
<select id="form_pulldown" ref={const44} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CENTRAL" >MAMBILIMA</option>
<option value="CENTRAL" >MWENSE</option>
</select></div>
<div style={cset("NCHELENGE")}>
  
<select id="form_pulldown" ref={const45} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="NCHELENGE" >NCHELENGE</option>
</select></div>
<div style={cset("SAMFYA")}>
  
<select id="form_pulldown" ref={const46} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="BANGWEULU" >BANGWEULU</option>
</select></div>
<div>
  
<select id="form_pulldown" ref={const47} style={cset("CHILANGA")}>
    <option value="" >Select Constituency</option>
<option value="CHILANGA" >CHILANGA</option>
</select></div>
<div style={cset("CHONGWE")}>
  
<select id="form_pulldown" ref={const48} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHONGWE" >CHONGWE</option>
</select></div>
<div>
  
<select id="form_pulldown" ref={const49} style={cset("KAFUE")}>
    <option value="" >Select Constituency</option>
<option value="KAFUE" >KAFUE</option>
</select></div>
<div style={cset("LUANGWA")}>
  
<select id="form_pulldown" ref={const50} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="FEIRA" >FEIRA</option>
</select></div>
<div style={cset("LUSAKA")}>
  
<select id="form_pulldown" ref={const51} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHAWAMA" >CHAWAMA</option>
<option value="KANYAMA" >KANYAMA</option>
<option value="LUSAKA CENTRAL" >LUSAKA CENTRAL</option>
<option value="MANDEVU" >MANDEVU</option>
<option value="MATERO" >MATERO</option>
</select></div>
<div style={cset("RUFUNSA")}>
  
<select id="form_pulldown" ref={const52} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="RUFUNSA" >RUFUNSA</option>
</select></div>
<div style={cset("CHINSALI")}>
  
<select id="form_pulldown" ref={const53} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHINSALI" >CHINSALI</option>
</select></div>
<div style={cset("ISOKA")}>
  
<select id="form_pulldown" ref={const54} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="ISOKA" >ISOKA</option>
</select></div>
<div style={cset("KANCHIBIYA")}>
  
<select id="form_pulldown" ref={const55} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KANCHIBIYA" >KANCHIBIYA</option>
</select></div>
<div style={cset("LAVUSHIMANDA")}>
  
<select id="form_pulldown" ref={const56} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MFUWE" >MFUWE</option>
</select></div>
<div style={cset("MAFINGA")}>
  
<select id="form_pulldown" ref={const57} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MAFINGA" >MAFINGA</option>
</select></div>
<div style={cset("MPIKA")}>
  
<select id="form_pulldown" ref={const58} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MPIKA" >MPIKA</option>
</select></div>
<div style={cset("SHIWANG'ANDU")}>
  
<select id="form_pulldown" ref={const59} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="SHIWANG'ANDU" >SHIWANG'ANDU</option>
</select></div>
<div style={cset("CHILUBI")}>
  
<select id="form_pulldown" ref={const60} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHILUBI" >CHILUBI</option>
</select></div>
<div style={cset("KAPUTA")}>
  
<select id="form_pulldown" ref={const61} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KAPUTA" >KAPUTA</option>
</select></div>
<div style={cset("KASAMA")}>
  
<select id="form_pulldown" ref={const62} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KASAMA CENTRAL" >KASAMA CENTRAL</option>
<option value="LUKASHYA" >LUKASHYA</option>
</select></div>
<div style={cset("LUNTE")}>
  
<select id="form_pulldown" ref={const63} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUNTE" >LUNTE</option>
</select></div>
<div style={cset("LUPOSOSHI")}>
  
<select id="form_pulldown" ref={const64} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUPOSOSHI" >LUPOSOSHI</option>
</select></div>
<div style={cset("MBALA")}>
  
<select id="form_pulldown" ref={const65} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MBALA" >MBALA</option>
</select></div>
<div style={cset("MPOROKOSO")}>
  
<select id="form_pulldown" ref={const66} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MPOROKOSO" >MPOROKOSO</option>
</select></div>
<div style={cset("MPULUNGU")}>
  
<select id="form_pulldown" ref={const67} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MPULUNGU" >MPULUNGU</option>
</select></div>
<div style={cset("MALOLE")}>
  
<select id="form_pulldown" ref={const68}  onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MALOLE" >MALOLE</option>
</select></div>
<div style={cset("NSAMA")}>
  
<select id="form_pulldown" ref={const69} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHIMBAMILONGA" >CHIMBAMILONGA</option>
</select></div>
<div style={cset("SENGA HILL")}>
  
<select id="form_pulldown" ref={const70} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="SENGA HILL" >SENGA HILL</option>
</select></div>
<div style={cset("CHAVUMA")}>
  
<select id="form_pulldown" ref={const71} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHAVUMA" >CHAVUMA</option>
</select></div>
<div style={cset("IKELENGE")}>
  
<select id="form_pulldown" ref={const72} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="IKELENGE" >IKELENGE</option>
</select></div>
<div style={cset("KABOMPO")}>
  
<select id="form_pulldown" ref={const73} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KABOMPO" >KABOMPO</option>
</select></div>
<div style={cset("KALUMBILA")}>
  
<select id="form_pulldown" ref={const74} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KALUMBILA" >KALUMBILA</option>
</select></div>
<div style={cset("KASEMPA")}>
  
<select id="form_pulldown" ref={const75} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KASEMPA" >KASEMPA</option>
</select></div>
<div style={cset("MANYINGA")}>
  
<select id="form_pulldown" ref={const76} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MANYINGA" >MANYINGA</option>
</select></div>
<div style={cset("MUFUMBWE")}>
  
<select id="form_pulldown" ref={const78} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MUFUMBWE" >MUFUMBWE</option>
</select></div>
<div style={cset("MUSHINDAMO")}>
  
<select id="form_pulldown" ref={const79} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MUSHINDAMO" >MUSHINDAMO</option>
</select></div>
<div style={cset("MWINILUNGA")}>
  
<select id="form_pulldown" ref={const80} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MWINILUNGA" >MWINILUNGA</option>
</select></div>
<div style={cset("SOLWEZI")}>
  
<select id="form_pulldown" ref={const81} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="SOLWEZI CENTRAL" >SOLWEZI CENTRAL</option>
</select></div>
<div style={cset("ZAMBEZI")}>
  
<select id="form_pulldown" ref={const82}  onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="ZAMBEZI EAST" >ZAMBEZI EAST</option>
</select></div>
<div style={cset("CHIKANKATA")}>
  
<select id="form_pulldown" ref={const83} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHIKANKATA" >CHIKANKATA</option>
</select></div>
<div style={cset("CHIRUNDU")}>
  
<select id="form_pulldown" ref={const84} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHIRUNDU" >CHIRUNDU</option>
</select></div>
<div style={cset("CHOMA")}>
  
<select id="form_pulldown" ref={const85} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="CHOMA CENTRAL" >CHOMA CENTRAL</option>
<option value="CHOMA CENTRAL" >MBABALA</option>
</select></div>
<div style={cset("GWEMBE")}>
  
<select id="form_pulldown" ref={const86} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="GWEMBE" >GWEMBE</option>
</select></div>
<div style={cset("ITEZHI TEZHI")}>
  
<select id="form_pulldown" ref={const87} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="ITEZHI TEZHI" >ITEZHI TEZHI</option>
</select></div>
<div style={cset("KALOMO")}>
  
<select id="form_pulldown" ref={const88} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="DUNDUMWEZI" >DUNDUMWEZI</option>
<option value="DUNDUMWEZI" >KALOMO CENTRAL</option>
</select></div>
<div style={cset("KAZUNGULA")}>
  
<select id="form_pulldown" ref={const89} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KATOMBOLA" >KATOMBOLA</option>
</select></div>
<div style={cset("LIVINGSTONE")}>
  
<select id="form_pulldown" ref={const90} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LIVINGSTONE" >LIVINGSTONE</option>
</select></div>
<div style={cset("MAZABUKA")}>
  
<select id="form_pulldown" ref={const91} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MAGOYE" >MAGOYE</option>
<option value="MAZABUKA CENTRAL" >MAZABUKA CENTRAL</option>
</select></div>
<div style={cset("MONZE")}>
  
<select id="form_pulldown" ref={const92} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="BWEENGWA" >BWEENGWA</option>
<option value="MONZE CENTRAL" >MONZE CENTRAL</option>
<option value="MOOMBA" >MOOMBA</option>
</select></div>
<div style={cset("PEMBA")}>
  
<select id="form_pulldown" ref={const93} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="PEMBA" >PEMBA</option>
</select></div>
<div style={cset("SIAVONGA")}>
  
<select id="form_pulldown" ref={const94} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="SIAVONGA" >SIAVONGA</option>
</select></div>
<div style={cset("SINAZONGWE")}>
  
<select id="form_pulldown" ref={const95} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="SINAZONGWE" >SINAZONGWE</option>
</select></div>
<div style={cset("ZIMBA")}>
  
<select id="form_pulldown" ref={const96} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MAPATIZYA" >MAPATIZYA</option>
</select></div>
<div style={cset("KALABO")}>
  
<select id="form_pulldown" ref={const97} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KALABO CENTRAL" >KALABO CENTRAL</option>
<option value="LIUWA" >LIUWA</option>
</select></div>
<div style={cset("KAOMA")}>
  
<select id="form_pulldown" ref={const98} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="KAOMA CENTRAL" >KAOMA CENTRAL</option>
<option value="MANGANGO" >MANGANGO</option>
</select></div>
<div style={cset("LIMULUNGA")}>
  
<select id="form_pulldown" ref={const99} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUENA" >LUENA</option>
</select></div>
<div style={cset("LUAMPA")}>
  
<select id="form_pulldown" ref={const100} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUAMPA" >LUAMPA</option>
</select></div>
<div style={cset("LUKULU")}>
  
<select id="form_pulldown" ref={const101} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="LUKULU EAST" >LUKULU EAST</option>
</select></div>
<div style={cset("MONGU")}>
  
<select id="form_pulldown" ref={const102} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MONGU CENTRAL" >MONGU CENTRAL</option>
<option value="NALIKWANDA" >NALIKWANDA</option>
</select></div>
<div style={cset("MULOBEZI")}>
  
<select id="form_pulldown" ref={const103} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MULOBEZI" >MULOBEZI</option>
</select></div>
<div style={cset("MWANDI")}>
  
<select id="form_pulldown" ref={const104} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="MWANDI" >MWANDI</option>
</select></div>
<div style={cset("NALOLO")}>
  
<select id="form_pulldown" ref={const105} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="NALOLO" >NALOLO</option>
</select></div>
<div style={cset("NKEYEMA")}>
  
<select id="form_pulldown" ref={const106} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="NKEYEMA" >NKEYEMA</option>
</select></div>
<div style={cset("SENANGA")}>
  
<select id="form_pulldown" ref={const107} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="SENANGA" >SENANGA</option>
</select></div>
<div style={cset("SESHEKE")}>
  
<select id="form_pulldown" ref={const108} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="SESHEKE" >SESHEKE</option>
</select></div>
<div style={cset("SHANG'OMBO")}>
  
<select id="form_pulldown" ref={const109} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="SINJEMBELA" >SINJEMBELA</option>
</select></div>
<div style={cset("SIKONGO")}>
  
<select id="form_pulldown" ref={const110} onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="SIKONGO" >SIKONGO</option>
</select></div>
<div style={cset("SIOMA")}>
  <div style={{fontSize:"12px"}} >Select Constituency</div>
<select id="form_pulldown"ref={const111}  onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value);i.wa("");clr_wrd()}} >
    <option value="" >Select Constituency</option>
<option value="SIOMA" >SIOMA</option>
</select></div>


<div>
<select id="form_pulldown" ref={ward1} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KATUBA")} >
<option value="" >Select Ward</option>
<option value="CHILOCHABALENJE" >CHILOCHABALENJE</option>
<option value="CHOLOKELO" >CHOLOKELO</option>
<option value="CHUNGA" >CHUNGA</option>
<option value="KABILE" >KABILE</option>
<option value="KAMAILA" >KAMAILA</option>
<option value="KATUBA" >KATUBA</option>
<option value="MUCHENJE" >MUCHENJE</option>
<option value="MUNGULE" >MUNGULE</option>
<option value="CHALOSHI" >CHALOSHI</option>
<option value="CHIBOMBO" >CHIBOMBO</option>
<option value="CHIKOBO" >CHIKOBO</option>
<option value="CHITANDA" >CHITANDA</option>
<option value="IPONGO" >IPONGO</option>
<option value="ITUMBWE" >ITUMBWE</option>
<option value="KAKOMA" >KAKOMA</option>
<option value="KALOLA" >KALOLA</option>
<option value="KEEMBE" >KEEMBE</option>
<option value="LUNJOFWA" >LUNJOFWA</option>
<option value="MALAMBANYAMA" >MALAMBANYAMA</option>
<option value="MASHIKILI" >MASHIKILI</option>
<option value="MUUNDU" >MUUNDU</option>
</select>

<select id="form_pulldown" ref={ward2} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHISAMBA")} >
<option value="" >Select Ward</option>
<option value="CHAMUKA" >CHAMUKA</option>
<option value="CHIKONKOMENE" >CHIKONKOMENE</option>
<option value="CHISAMBA" >CHISAMBA</option>
<option value="KAMANO" >KAMANO</option>
<option value="LITETA" >LITETA</option>
<option value="MISWA" >MISWA</option>
<option value="MONANGOMBE" >MONANGOMBE</option>
<option value="MULUNGUSHI" >MULUNGUSHI</option>
<option value="MUSWISHI" >MUSWISHI</option>
<option value="MUTENGA" >MUTENGA</option>
<option value="MWANTAYA" >MWANTAYA</option>
<option value="MWAPULA" >MWAPULA</option>
<option value="CHALILO" >CHALILO</option>
<option value="CHIPUNDU" >CHIPUNDU</option>
<option value="CHITAMBO" >CHITAMBO</option>
<option value="KABANSA" >KABANSA</option>
<option value="KANONA" >KANONA</option>
<option value="KATONGA" >KATONGA</option>
<option value="LULIMALA" >LULIMALA</option>
<option value="LUOMBWA" >LUOMBWA</option>
<option value="LUSENGA" >LUSENGA</option>
<option value="LUSHIBASHI" >LUSHIBASHI</option>
<option value="MAILO" >MAILO</option>
<option value="MPELEMBE" >MPELEMBE</option>
<option value="MUCHINKA" >MUCHINKA</option>
<option value="MWESHE" >MWESHE</option>
<option value="NAKATAMBO" >NAKATAMBO</option>
<option value="SERENJE" >SERENJE</option>
</select>

<select id="form_pulldown" ref={ward3} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("BWACHA")} >
<option value="" >Select Ward</option>
<option value="BEN KAFUPI" >BEN KAFUPI</option>
<option value="BWACHA" >BWACHA</option>
<option value="CHILILALILA" >CHILILALILA</option>
<option value="CHIMANIMANI" >CHIMANIMANI</option>
<option value="CHINYANJA" >CHINYANJA</option>
<option value="KANG'OMBA" >KANG'OMBA</option>
<option value="KAWAMA" >KAWAMA</option>
<option value="MAKULULU" >MAKULULU</option>
<option value="MUNGA" >MUNGA</option>
<option value="MUNYAMA" >MUNYAMA</option>
<option value="MUWOWO EAST" >MUWOWO EAST</option>
<option value="MUWOWO WEST" >MUWOWO WEST</option>
<option value="NGUNGU" >NGUNGU</option>
<option value="ZAMBEZI" >ZAMBEZI</option>
</select>

<select id="form_pulldown" ref={ward4} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KABWE CENTRAL")} >
<option value="" >Select Ward</option>
<option value="CHIRWA" >CHIRWA</option>
<option value="DAVID RAMUSHU" >DAVID RAMUSHU</option>
<option value="HIGHRIDGE" >HIGHRIDGE</option>
<option value="JUSTINE KABWE" >JUSTINE KABWE</option>
<option value="KALONGA" >KALONGA</option>
<option value="KAPUTULA" >KAPUTULA</option>
<option value="KATONDO" >KATONDO</option>
<option value="LUANGWA" >LUANGWA</option>
<option value="LUANSASE" >LUANSASE</option>
<option value="LUKANGA" >LUKANGA</option>
<option value="MOOMBA" >MOOMBA</option>
<option value="MPIMA" >MPIMA</option>
<option value="NAKOLI" >NAKOLI</option>
<option value="NJANJI" >NJANJI</option>
<option value="WAYA" >WAYA</option>
</select>

<select id="form_pulldown" ref={ward5} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KAPIRI MPOSHI")} >
<option value="" >Select Ward</option>
<option value="CHANG'ONDO" >CHANG'ONDO</option>
<option value="CHIBWELELO" >CHIBWELELO</option>
<option value="IMANSA" >IMANSA</option>
<option value="KABWALE" >KABWALE</option>
<option value="KAKWELESA" >KAKWELESA</option>
<option value="KAMPUMBA" >KAMPUMBA</option>
<option value="KAPIRI MPOSHI" >KAPIRI MPOSHI</option>
<option value="KASANTA" >KASANTA</option>
<option value="KASHITU" >KASHITU</option>
<option value="LUKANGA" >LUKANGA</option>
<option value="LUNCHU" >LUNCHU</option>
<option value="LUNSEMFWA" >LUNSEMFWA</option>
<option value="MPUNDE" >MPUNDE</option>
<option value="MUBOFWE" >MUBOFWE</option>
<option value="MUNGA" >MUNGA</option>
<option value="MUSHIMBILI" >MUSHIMBILI</option>
<option value="MUTETESHI" >MUTETESHI</option>
<option value="NCHEMBWE" >NCHEMBWE</option>
</select>

<select id="form_pulldown" ref={ward6} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MKUSHI SOUTH")} >
<option value="" >Select Ward</option>
<option value="CHIMIKA" >CHIMIKA</option>
<option value="CHING'OMBE" >CHING'OMBE</option>
<option value="CHIPABA" >CHIPABA</option>
<option value="KAMIMBYA" >KAMIMBYA</option>
<option value="KATUKUTU" >KATUKUTU</option>
<option value="LUNDASHI" >LUNDASHI</option>
<option value="LWAMBULU" >LWAMBULU</option>
<option value="MIBANGA" >MIBANGA</option>
<option value="MUNDA" >MUNDA</option>
<option value="MUSWISHI" >MUSWISHI</option>
<option value="MWALALA" >MWALALA</option>
<option value="NKOMASHI" >NKOMASHI</option>
<option value="CHALATA" >CHALATA</option>
<option value="CHIBEFWE" >CHIBEFWE</option>
<option value="CHIKANDA" >CHIKANDA</option>
<option value="CHITINA" >CHITINA</option>
<option value="KABENGELESHI" >KABENGELESHI</option>
<option value="KALWA" >KALWA</option>
<option value="MATUKU" >MATUKU</option>
<option value="MUNSAKAMBA" >MUNSAKAMBA</option>
<option value="MUNSHIBEMBA" >MUNSHIBEMBA</option>
<option value="MUSOFU" >MUSOFU</option>
<option value="NKOLONGA" >NKOLONGA</option>
<option value="NKULUMASHIBA" >NKULUMASHIBA</option>
<option value="NKUMBI" >NKUMBI</option>
<option value="NSHINSO" >NSHINSO</option>
<option value="TEMBWE" >TEMBWE</option>
<option value="UPPER LUNSEMFWA" >UPPER LUNSEMFWA</option>
</select>

<select id="form_pulldown" ref={ward7} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MUMBWA")} >
<option value="" >Select Ward</option>
<option value="CHIBOLYO" >CHIBOLYO</option>
<option value="KALWANYEMBE" >KALWANYEMBE</option>
<option value="KAMILAMBO" >KAMILAMBO</option>
<option value="LUTALE" >LUTALE</option>
<option value="MAKEBO" >MAKEBO</option>
<option value="MPUSU" >MPUSU</option>
<option value="MUMBA" >MUMBA</option>
<option value="MUPONA" >MUPONA</option>
<option value="NALUSANGA" >NALUSANGA</option>
<option value="NALUVWI" >NALUVWI</option>
<option value="NAMBALA" >NAMBALA</option>
<option value="SHIMBIZHI" >SHIMBIZHI</option>
</select>

<select id="form_pulldown" ref={ward8} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NANGOMA")} >
<option value="" >Select Ward</option>
<option value="CHISALU" >CHISALU</option>
<option value="CHOMA" >CHOMA</option>
<option value="KEEZWA" >KEEZWA</option>
<option value="MATALA" >MATALA</option>
<option value="MYOOYE" >MYOOYE</option>
<option value="NAKASAKA" >NAKASAKA</option>
<option value="NALUBANDA" >NALUBANDA</option>
<option value="NANGOMA" >NANGOMA</option>
<option value="SHICHANZU" >SHICHANZU</option>
</select>

<select id="form_pulldown" ref={ward9} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUFUBU")} >
<option value="" >Select Ward</option>
<option value="CHILWA" >CHILWA</option>
<option value="CHISANGA" >CHISANGA</option>
<option value="CHISANGWA" >CHISANGWA</option>
<option value="CHITUMBA" >CHITUMBA</option>
<option value="IWONDE" >IWONDE</option>
<option value="LUAMALA" >LUAMALA</option>
<option value="MUKUBWE" >MUKUBWE</option>
<option value="NGABWE" >NGABWE</option>
</select>

<select id="form_pulldown" ref={ward10} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MUCHINGA")} >
<option value="" >Select Ward</option>
<option value="CHIBALE" >CHIBALE</option>
<option value="CHISOMO" >CHISOMO</option>
<option value="KABWE KUPELA" >KABWE KUPELA</option>
<option value="LUKUSASHI" >LUKUSASHI</option>
<option value="MASANINGA" >MASANINGA</option>
<option value="SANCHA" >SANCHA</option>
</select>

<select id="form_pulldown" ref={ward11} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SERENJE")} >
<option value="" >Select Ward</option>
<option value="CHISANGWA" >CHISANGWA</option>
<option value="IBOLELO" >IBOLELO</option>
<option value="KABAMBA" >KABAMBA</option>
<option value="KASHISHI" >KASHISHI</option>
<option value="LUPIYA" >LUPIYA</option>
<option value="MBASWA" >MBASWA</option>
<option value="MILENJE" >MILENJE</option>
<option value="MUCHINDA" >MUCHINDA</option>
<option value="MUSANGASHI" >MUSANGASHI</option>
</select>

<select id="form_pulldown" ref={ward12} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MWEMBEZHI")} >
<option value="" >Select Ward</option>
<option value="CHABOTA" >CHABOTA</option>
<option value="CHIKONKA" >CHIKONKA</option>
<option value="KALUNDU" >KALUNDU</option>
<option value="KAPYANGA EAST" >KAPYANGA EAST</option>
<option value="KAPYANGA WEST" >KAPYANGA WEST</option>
<option value="MAKOMBWE" >MAKOMBWE</option>
<option value="MUKULAIKWA" >MUKULAIKWA</option>
<option value="MUTOMBE" >MUTOMBE</option>
<option value="NAKAIBA" >NAKAIBA</option>
<option value="NAMPEYA" >NAMPEYA</option>
<option value="NAMPUNDWE" >NAMPUNDWE</option>
<option value="SALA" >SALA</option>
</select>

<select id="form_pulldown" ref={ward13} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHILILABOMBWE")} >
<option value="" >Select Ward</option>
<option value="ANOYA ZULU" >ANOYA ZULU</option>
<option value="CHILIMINA" >CHILIMINA</option>
<option value="CHITAMBI" >CHITAMBI</option>
<option value="CHITIMUKULU" >CHITIMUKULU</option>
<option value="HELEN KAUNDA" >HELEN KAUNDA</option>
<option value="ILUTE YETA" >ILUTE YETA</option>
<option value="JAMES PHIRI" >JAMES PHIRI</option>
<option value="JOSEPH MWILWA" >JOSEPH MWILWA</option>
<option value="KAFUE" >KAFUE</option>
<option value="KAKOSO" >KAKOSO</option>
<option value="KAMENZA EAST" >KAMENZA EAST</option>
<option value="KAMINA" >KAMINA</option>
<option value="KASUMBALESA" >KASUMBALESA</option>
<option value="KAWAMA" >KAWAMA</option>
<option value="LUBANSA" >LUBANSA</option>
<option value="MATHEW NKOLOMA" >MATHEW NKOLOMA</option>
<option value="MIYANDA" >MIYANDA</option>
<option value="MUKUKA" >MUKUKA</option>
<option value="MUMBA" >MUMBA</option>
<option value="MVULA" >MVULA</option>
<option value="NAKATINDI" >NAKATINDI</option>
<option value="NGEBE" >NGEBE</option>
<option value="SILWIZYA" >SILWIZYA</option>
<option value="YOTAM MULEYA" >YOTAM MULEYA</option>
</select>

<select id="form_pulldown" ref={ward14} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHINGOLA")} >
<option value="" >Select Ward</option>
<option value="CHABANYAMA" >CHABANYAMA</option>
<option value="CHIKOLA" >CHIKOLA</option>
<option value="CHINGOLA" >CHINGOLA</option>
<option value="CHITIMUKULU" >CHITIMUKULU</option>
<option value="CHIWEMPALA" >CHIWEMPALA</option>
<option value="GIBSON CHIFWEMBE" >GIBSON CHIFWEMBE</option>
<option value="IPAFU" >IPAFU</option>
<option value="KABUNGO" >KABUNGO</option>
<option value="KALILO" >KALILO</option>
<option value="KAMUCHANGA" >KAMUCHANGA</option>
<option value="KASOMPE" >KASOMPE</option>
<option value="LULAMBA" >LULAMBA</option>
<option value="MAITENEKE" >MAITENEKE</option>
<option value="MIMBULA" >MIMBULA</option>
<option value="MUCHINSHI" >MUCHINSHI</option>
<option value="MUSENGA" >MUSENGA</option>
<option value="MUTENDA" >MUTENDA</option>
<option value="TWATASHA" >TWATASHA</option>
</select>

<select id="form_pulldown" ref={ward15} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NCHANGA")} >
<option value="" >Select Ward</option>
<option value="BUNTUNGWA" >BUNTUNGWA</option>
<option value="BUPALO" >BUPALO</option>
<option value="KABUNDI" >KABUNDI</option>
<option value="KABUTA" >KABUTA</option>
<option value="KAPISHA" >KAPISHA</option>
<option value="KASALA" >KASALA</option>
<option value="KWACHA" >KWACHA</option>
<option value="LUANO" >LUANO</option>
<option value="NCHANGA" >NCHANGA</option>
<option value="NSANSA" >NSANSA</option>
<option value="SEKELA" >SEKELA</option>
</select>

<select id="form_pulldown" ref={ward16} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KALULUSHI")} >
<option value="" >Select Ward</option>
<option value="BUSEKO" >BUSEKO</option>
<option value="CHAMBISHI" >CHAMBISHI</option>
<option value="CHATI" >CHATI</option>
<option value="CHEMBE" >CHEMBE</option>
<option value="CHIBULUMA" >CHIBULUMA</option>
<option value="DONGWE" >DONGWE</option>
<option value="ICHIMPE" >ICHIMPE</option>
<option value="KAFUE" >KAFUE</option>
<option value="KALANGA" >KALANGA</option>
<option value="KALENGWA" >KALENGWA</option>
<option value="KALUNGWISHI" >KALUNGWISHI</option>
<option value="KANKOSHI" >KANKOSHI</option>
<option value="LUAPULA" >LUAPULA</option>
<option value="LUBANGA" >LUBANGA</option>
<option value="LUBUTO" >LUBUTO</option>
<option value="LUKOSHI" >LUKOSHI</option>
<option value="LULAMBA" >LULAMBA</option>
<option value="MUSAKASHI" >MUSAKASHI</option>
<option value="MWAMBASHI" >MWAMBASHI</option>
<option value="NGWESHI" >NGWESHI</option>
<option value="NSOKOLOKO" >NSOKOLOKO</option>
<option value="REMMY CHISUPA" >REMMY CHISUPA</option>
<option value="SITWE" >SITWE</option>
<option value="TWAITEKA" >TWAITEKA</option>
</select>

<select id="form_pulldown" ref={ward17} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHIMWEMWE")} >
<option value="" >Select Ward</option>
<option value="BUNTUNGWA" >BUNTUNGWA</option>
<option value="CHIMWEMWE" >CHIMWEMWE</option>
<option value="ITIMPI" >ITIMPI</option>
<option value="KAMATIPA" >KAMATIPA</option>
<option value="KAWAMA" >KAWAMA</option>
<option value="LUBUTO" >LUBUTO</option>
<option value="TWATASHA" >TWATASHA</option>
</select>

<select id="form_pulldown" ref={ward18} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KAMFINSA")} >
<option value="" >Select Ward</option>
<option value="BUPE" >BUPE</option>
<option value="KAFUE" >KAFUE</option>
<option value="KAMFINSA" >KAMFINSA</option>
<option value="NDEKE" >NDEKE</option>
</select>

<select id="form_pulldown" ref={ward19} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KWACHA")} >
<option value="" >Select Ward</option>
<option value="BULANGILILO" >BULANGILILO</option>
<option value="CHANTETE" >CHANTETE</option>
<option value="IPUSUKILO" >IPUSUKILO</option>
<option value="KWACHA" >KWACHA</option>
<option value="LUBWA" >LUBWA</option>
<option value="MUSONDA" >MUSONDA</option>
<option value="RIVER SIDE" >RIVER SIDE</option>
</select>



{/*-------------------------------------------------------*/}







<select id="form_pulldown" ref={ward20} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NKANA")} >
<option value="" >Select Ward</option>
<option value="BUCHI" >BUCHI</option>
<option value="KAMAKONDE" >KAMAKONDE</option>
<option value="LUYANDO" >LUYANDO</option>
<option value="MINDOLO" >MINDOLO</option>
<option value="MISESHI" >MISESHI</option>
<option value="MUKUBA" >MUKUBA</option>
<option value="PARKLANDS" >PARKLANDS</option>
<option value="ROKANA" >ROKANA</option>
</select>

<select id="form_pulldown" ref={ward21} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("WUSAKILE")} >
<option value="" >Select Ward</option>
<option value="CHAMBOLI" > CHAMBOLI</option>    
<option value="CHIBOTE" > CHIBOTE</option>  
<option value="LIMAPOSA" > LIMAPOSA</option>  
<option value="LUANGWA" > LUANGWA</option>  
<option value="LUTO" > LUTO</option>    
<option value="WUSAKILE" > WUSAKILE</option>  
<option value="BALUBA" > BALUBA</option>  
<option value="BUNTUNGWA" > BUNTUNGWA</option>  
<option value="BUTEKO" > BUTEKO</option>  
<option value="CHAWAMA" > CHAWAMA</option>  
<option value="CHITWI" > CHITWI</option>  
<option value="FISENGE" > FISENGE</option>  
<option value="JAMES PHIRI" > JAMES PHIRI</option>  
<option value="KAMUCHANGA" > KAMUCHANGA</option>  
<option value="LEVI CHITO" > LEVI CHITO</option>  
<option value="MIKOMFWA" > MIKOMFWA</option>  
<option value="MPELEMBE" > MPELEMBE</option>  
<option value="MPUNDU" > MPUNDU</option>  
<option value="MULUNGUSHI" > MULUNGUSHI</option>  
<option value="MWAISENI" > MWAISENI</option>  
<option value="TWASHUKA" > TWASHUKA</option>  
<option value="ZAMBEZI" > ZAMBEZI</option>  
  
</select>

<select id="form_pulldown" ref={ward22} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("ROAN")} >
<option value="" >Select Ward</option>
<option value="BUYANTANSHI" > BUYANTANSHI</option>
<option value="CHILABULA" > CHILABULA</option>
<option value="JUSTINE KABWE" > JUSTINE KABWE</option>
<option value="KAFUBU" > KAFUBU</option>
<option value="KAFUE" > KAFUE</option>
<option value="KANSENGU" > KANSENGU</option>
<option value="KAWAMA" > KAWAMA</option>
<option value="LUMUMBA" > LUMUMBA</option>
<option value="MAPOSA" > MAPOSA</option>
<option value="MILYASHI" > MILYASHI</option>
<option value="MPATAMATU" > MPATAMATU</option>
<option value="NGEBE" > NGEBE</option>
<option value="NKOLOMA" > NKOLOMA</option>
<option value="NKULAMASHIBA" > NKULAMASHIBA</option>
</select>

<select id="form_pulldown" ref={ward23} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUFWANYAMA")} >
<option value="" >Select Ward</option>
<option value="BULAYA" > BULAYA</option>
<option value="CHANTETE" > CHANTETE</option>
<option value="CHIBANGA" > CHIBANGA</option>
<option value="CHINEMU" > CHINEMU</option>
<option value="KABUNDIA" > KABUNDIA</option>
<option value="KAFUBU" > KAFUBU</option>
<option value="KANSANTA" > KANSANTA</option>
<option value="KANSOKA" > KANSOKA</option>
<option value="KATEMBULA" > KATEMBULA</option>
<option value="LUFWANYAM" > LUFWANYAM</option>
<option value="LUSWISHI" > LUSWISHI</option>
<option value="LWABUFUBO" > LWABUFUBO</option>
<option value="MIBENGE" > MIBENGE</option>
<option value="MILOPA" > MILOPA</option>
<option value="MITWE" > MITWE</option>
<option value="MPINDI" > MPINDI</option>
<option value="MUKUMBO" > MUKUMBO</option>
<option value="MUSHINGAS" > MUSHINGAS</option>
<option value="MWELUSHI" > MWELUSHI</option>
<option value="SOKONTWE" > SOKONTWE</option>

</select>

<select id="form_pulldown" ref={ward24} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KAFULAFUTA")} >
<option value="" >Select Ward</option>
<option value="CHONDWE" > CHONDWE</option>
<option value="ISHITWE" > ISHITWE</option>
<option value="KATONTE" > KATONTE</option>
<option value="MAJALIWA" > MAJALIWA</option>
<option value="MAPALO" > MAPALO</option>
<option value="MIENGWE" > MIENGWE</option>
<option value="MUTABA" > MUTABA</option>
<option value="MWATISHI" > MWATISHI</option>

</select>

<select id="form_pulldown" ref={ward25} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MASAITI")} >
<option value="" >Select Ward</option>
<option value="CHILULU" >CHILULU</option>
<option value="CHINONDO" >CHINONDO</option>
<option value="KAMIFUNGO" >KAMIFUNGO</option>
<option value="KASHITU" >KASHITU</option>
<option value="KATUBA" >KATUBA</option>
<option value="LUANSOBE" >LUANSOBE</option>
<option value="LUMANO" >LUMANO</option>
<option value="MASANGANO" >MASANGANO</option>
<option value="MIPUTU" >MIPUTU</option>
<option value="MISHIKISHI" >MISHIKISHI</option>
<option value="SHIMIBANGA" >SHIMIBANGA</option>
</select>

<select id="form_pulldown" ref={ward26} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MPONGWE CENTRAL")} >
<option value="" >Select Ward</option>
<option value="CHISAPA" > CHISAPA</option>
<option value="IBENGA" > IBENGA</option>
<option value="IPUMBU" > IPUMBU</option>
<option value="KALWEO" > KALWEO</option>
<option value="KANSONGA" > KANSONGA</option>
<option value="KANYENDA" > KANYENDA</option>
<option value="KASAMBA" > KASAMBA</option>
<option value="KASHIBA" > KASHIBA</option>
<option value="LUSWISHI" > LUSWISHI</option>
<option value="MIKATA" > MIKATA</option>
<option value="MPONGWE CENTRAL" > MPONGWE CENTRAL</option>
<option value="MUNKUMPU" > MUNKUMPU</option>
<option value="MUSOFU" > MUSOFU</option>
<option value="NAMPAMBA" > NAMPAMBA</option>
<option value="NTANDA" > NTANDA</option>

</select>

<select id="form_pulldown" ref={ward27} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KANKOYO")} >
<option value="" >Select Ward</option>
<option value="BUFUKE" >BUFUKE</option>
<option value="BUNTUNGWA" >BUNTUNGWA</option>
<option value="BUTONDO" >BUTONDO</option>
<option value="FIBUSA" >FIBUSA</option>
<option value="JOHN KAMPENGELE" >JOHN KAMPENGELE</option>
<option value="KANGWA NSULUKA" >KANGWA NSULUKA</option>
<option value="KWACHA" >KWACHA</option>
<option value="LUANSOBE" >LUANSOBE</option>
<option value="MPELEMBE" >MPELEMBE</option>
</select>

<select id="form_pulldown" ref={ward28} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KANTANSHI")} >
<option value="" >Select Ward</option>
<option value="BWAFWANO" >BWAFWANO</option>
<option value="BWEMBYA SILWIZYA" >BWEMBYA SILWIZYA</option>
<option value="DAVID KAUNDA" >DAVID KAUNDA</option>
<option value="LEYA MUKUTU" >LEYA MUKUTU</option>
<option value="MAINA SOKO" >MAINA SOKO</option>
<option value="MINAMBE" >MINAMBE</option>
<option value="MOKAMBO" >MOKAMBO</option>
<option value="MULUNGUSHI" >MULUNGUSHI</option>
<option value="MUPAMBE" >MUPAMBE</option>
<option value="MURUNDU" >MURUNDU</option>
<option value="SHINDE" >SHINDE</option>
</select>


<select id="form_pulldown" ref={ward29} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KANTANSHI")} >
<option value="" >Select Ward</option>
<option value="BWANANYINA" >  BWANANYINA</option>
<option value="CHACHACHA" >  CHACHACHA</option>
<option value="DAVID LUNDA" >  DAVID LUNDA</option>
<option value="HANKY KALANGA" >  HANKY KALANGA</option>
<option value="KAFUE" >  KAFUE</option>
<option value="KAMUCHANGA" >  KAMUCHANGA</option>
<option value="KANSUSWA" >  KANSUSWA</option>
<option value="KASEMPA" >  KASEMPA</option>
<option value="KAWAMA" >  KAWAMA</option>
<option value="MUTUNDU" >  MUTUNDU</option>
</select>


<select id="form_pulldown" ref={ward30} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("BWANA MKUBWA ")} >
<option value="" >Select Ward</option>
<option value="CHICHELE" >  CHICHELE</option>
<option value="ITAWA" >  ITAWA</option>
<option value="KANTOLOMBA" >  KANTOLOMBA</option>
<option value="KAVU" >  KAVU</option>
<option value="LUPILI" >  LUPILI</option>
<option value="MUNKULUNGWE" >  MUNKULUNGWE</option>
<option value="MUSHILI" >  MUSHILI</option>
<option value="TWASHUKA" >  TWASHUKA</option>
</select>

<select id="form_pulldown" ref={ward31} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHIFUBU ")} >
<option value="" >Select Ward</option>
<option value="CHIFUBU" > CHIFUBU</option>
<option value="FIBOBE" > FIBOBE</option>
<option value="KAMBA" > KAMBA</option>
<option value="KANIKI" > KANIKI</option>
<option value="KANYANJ" > KANYANJ</option>
<option value="KAWAMA" > KAWAMA</option>
<option value="PAMODZI" > PAMODZI</option>
<option value="KABUSHI" > KABUSHI</option>
<option value="KAFUBU" > KAFUBU</option>
<option value="KALOKO" > KALOKO</option>
<option value="LUBUTO" > LUBUTO</option>
<option value="MASALA" > MASALA</option>
<option value="MUKUBA" > MUKUBA</option>
<option value="SKYWAYS" > SKYWAYS</option>
<option value="TOKA" > TOKA</option>
</select>

<select id="form_pulldown" ref={ward32} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NDOLA CENTRAL ")} >
<option value="" >Select Ward</option>
<option value="DAG HAMMERS JOELD" > DAG HAMMERS JOELD</option>
<option value="KANINI" > KANINI</option>
<option value="KANSENSHI" > KANSENSHI</option>
<option value="MAPALO" > MAPALO</option>
<option value="NKWAZI" > NKWAZI</option>
<option value="TWAPIA" > TWAPIA</option>
<option value="YENGWE" > YENGWE</option>
</select>



<select id="form_pulldown" ref={ward33} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHADIZA")} >
<option value="" >Select Ward</option>
<option value="AMBIDZI" > AMBIDZI</option>
<option value="BWANUNKHA" > BWANUNKHA</option>
<option value="CHADIZA" > CHADIZA</option>
<option value="CHAMANDALA" > CHAMANDALA</option>
<option value="CHANJOWE" > CHANJOWE</option>
<option value="CHILENGA" > CHILENGA</option>
<option value="KABVUMO" > KABVUMO</option>
<option value="KALUMA" > KALUMA</option>
<option value="KAMPINI" > KAMPINI</option>
<option value="KANDABWAKO" > KANDABWAKO</option>
<option value="KAPACHI" > KAPACHI</option>
<option value="KHUMBA" > KHUMBA</option>
<option value="MANGWE" > MANGWE</option>
<option value="MANJE" > MANJE</option>
<option value="MWANGAZI" > MWANGAZI</option>
<option value="NAVILURI" > NAVILURI</option>
<option value="NGALA" > NGALA</option>
<option value="NSADZU" > NSADZU</option>
<option value="TAFERANSONI" > TAFERANSONI</option>
<option value="TIKONDANE" > TIKONDANE</option>
</select>



<select id="form_pulldown" ref={ward34}  onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHAMA NORTH")} >
<option value="" >Select Ward</option>
<option value="CHISUNGA" > CHISUNGA</option>
<option value="KALINKHU" > KALINKHU</option>
<option value="KAMPHEMBA" > KAMPHEMBA</option>
<option value="KAOZI" > KAOZI</option>
<option value="LUANGWA" > LUANGWA</option>
<option value="MANTHEPA" > MANTHEPA</option>
<option value="MAZONDE" > MAZONDE</option>
<option value="MBAZI" > MBAZI</option>
<option value="MPHALAUSENGA" > MPHALAUSENGA</option>
<option value="MUCHINGA" > MUCHINGA</option>
<option value="MWALALA" > MWALALA</option>
<option value="NDUNDA" > NDUNDA</option>
<option value="NKHANKHA" > NKHANKHA</option>
<option value="BAZIMU" > BAZIMU</option>
<option value="CHIBUNGWE" > CHIBUNGWE</option>
<option value="CHILENJE" > CHILENJE</option>
<option value="CHILUBALUBA" > CHILUBALUBA</option>
<option value="CHIPALA" > CHIPALA</option>
<option value="LUMEZI" > LUMEZI</option>
<option value="LUNZI" > LUNZI</option>
<option value="LUPAMAZI" > LUPAMAZI</option>
<option value="MABINGA" > MABINGA</option>
<option value="MAPAMBA" > MAPAMBA</option>
<option value="VILIMUKULU" > VILIMUKULU</option>
</select>


<select id="form_pulldown" ref={ward35} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHASEFU")} >
<option value="" >Select Ward</option>
<option value="CHABOLI" >  CHABOLI</option>
<option value="CHIZINGIZI" >  CHIZINGIZI</option>
<option value="KAJILIME" >  KAJILIME</option>
<option value="KAPILISANG" >  KAPILISANG</option>
<option value="LUWEREZI" >  LUWEREZI</option>
<option value="MAGODI" >  MAGODI</option>
<option value="MANDA HILL" >  MANDA HILL</option>
<option value="MEMBE" >  MEMBE</option>
<option value="NKHANGA" >  NKHANGA</option>
<option value="SUSA" >  SUSA</option>
</select>


<select id="form_pulldown" ref={ward36} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHIPANGALI")} >
<option value="" >Select Ward</option>
<option value="CHIPANGALI" > CHIPANGALI</option>
<option value="KASENGA" > KASENGA</option>
<option value="LUNKHUSWE" > LUNKHUSWE</option>
<option value="MADZIATUBA" > MADZIATUBA</option>
<option value="MSANDILE" > MSANDILE</option>
<option value="NTHOPE" > NTHOPE</option>
<option value="RUKUZYE" > RUKUZYE</option>
<option value="SISINJE" > SISINJE</option>
</select>


<select id="form_pulldown" ref={ward37} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHIPATA")} >
<option value="" >Select Ward</option>
<option value="CENTRAL DILIKA" >  CENTRAL DILIKA</option>
<option value="CENTRAL KANJALA" >  CENTRAL KANJALA</option>
<option value="CENTRAL KAPATA" >  CENTRAL KAPATA</option>
<option value="CENTRAL MASUPE" >  CENTRAL MASUPE</option>
<option value="CENTRAL MSANGA" >  CENTRAL MSANGA</option>
</select>



<select id="form_pulldown" ref={ward38} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUANGENI")} >
<option value="" >Select Ward</option>
<option value="CHIKANDO" >    CHIKANDO</option>
<option value="KAZIMULE" >   KAZIMULE</option>
<option value="KHOVA" >    KHOVA</option>
<option value="MAKANGILA" >    MAKANGILA</option>
<option value="MWAMI" >    MWAMI</option>
<option value="NSINGO" >    NSINGO</option>
</select>

<select id="form_pulldown" ref={ward39} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KASENENGWA")} >
<option value="" >Select Ward</option>
<option value="CHINGAZI" >   CHINGAZI</option>
<option value="CHIPARAMBA" >   CHIPARAMBA</option>
<option value="KWENJE" >   KWENJE</option>
<option value="MAKUNGWA" >   MAKUNGWA</option>
<option value="MBOZA" >   MBOZA</option>
<option value="MKOWE" >   MKOWE</option>
<option value="MPUNZA" >   MPUNZA</option>
<option value="NGÔÇÖONGWE" >   NGÔÇÖONGWE</option>
</select>


<select id="form_pulldown" ref={ward40} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MILANZI")} >
<option value="" >Select Ward</option>
<option value="CHINDWALE" >   CHINDWALE</option>
<option value="DOLE" >   DOLE</option>
<option value="KAFUMBWE" >   KAFUMBWE</option>
<option value="KAMPHAMBE" >   KAMPHAMBE</option>
<option value="KAPANGULULA" >   KAPANGULULA</option>
<option value="KAPOCHE" >   KAPOCHE</option>
<option value="KASAMBANDOLA" >   KASAMBANDOLA</option>
<option value="KATIULA" >   KATIULA</option>
<option value="KAZALA" >   KAZALA</option>
<option value="MILANZI" >   MILANZI</option>
<option value="YOWOYANI" >   YOWOYANI</option>
<option value="CHAVUKA" >   CHAVUKA</option>
<option value="CHILONGAMABWE" >   CHILONGAMABWE</option>
<option value="CHIMTENDE" >   CHIMTENDE</option>
<option value="KADULA" >   KADULA</option>
<option value="KAMIZA" >   KAMIZA</option>
<option value="KAZAKALUBA" >   KAZAKALUBA</option>
<option value="LUKWETA" >   LUKWETA</option>
<option value="MATUNGA" >   MATUNGA</option>
<option value="MKAIKA" >   MKAIKA</option>
<option value="MPHANGWE" >   MPHANGWE</option>
<option value="VULAMKOKO" >   VULAMKOKO</option>
</select>
 



<select id="form_pulldown" ref={ward41} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUMEZI")} >
<option value="" >Select Ward</option>
<option value="CHAMTOWA" >   CHAMTOWA</option>
<option value="CHIBANDE" >   CHIBANDE</option>
<option value="DIWA" >   DIWA</option>
<option value="KACHAMA" >   KACHAMA</option>
<option value="KAIKUMBE" >   KAIKUMBE</option>
<option value="KAMIMBA" >   KAMIMBA</option>
<option value="KAPANGALA" >   KAPANGALA</option>
<option value="KAZEMBE" >   KAZEMBE</option>
<option value="LUKUSUZI" >   LUKUSUZI</option>
<option value="LUMIMBA" >   LUMIMBA</option>
<option value="WACHITANGACHI" >   WACHITANGACHI</option>
</select>


<select id="form_pulldown" ref={ward42} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUNDAZI")} >
<option value="" >Select Ward</option>
<option value="CHILOLA" >  CHILOLA</option>
<option value="CHIMALIRO" >  CHIMALIRO</option>
<option value="LUNEVWA" >  LUNEVWA</option>
<option value="MKOMBA" >  MKOMBA</option>
<option value="MNYAMAZI" >  MNYAMAZI</option>
<option value="MPHAMBA" >  MPHAMBA</option>
<option value="MSUZI" >  MSUZI</option>
<option value="NDONDA" >  NDONDA</option>
<option value="NTHITIMILA" >  NTHITIMILA</option>
<option value="VUU" >  VUU</option>
</select>


<select id="form_pulldown" ref={ward43} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MSANZALA")} >
<option value="" >Select Ward</option>
<option value="CHIKOWA" >  CHIKOWA</option>
<option value="CHINGOLO" >  CHINGOLO</option>
<option value="CHISANGU" >  CHISANGU</option>
<option value="LUSANGAZI" >  LUSANGAZI</option>
<option value="LUTWAZI" >  LUTWAZI</option>
<option value="MATEYO MZEKA" >  MATEYO MZEKA</option>
<option value="MAWANDA" >  MAWANDA</option>
<option value="MUDONSA" >  MUDONSA</option>
<option value="NYAKAWISE" >  NYAKAWISE</option>
<option value="SINGOZI" >  SINGOZI</option>
<option value="UKWIMI" >  UKWIMI</option>
</select>



<select id="form_pulldown" ref={ward44} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MALAMBO")} >
<option value="" >Select Ward</option>
<option value="CHIKOWA" >  CHIKOWA</option>
<option value="CHIPAKO" >  CHIPAKO</option>
<option value="CHIPAPA" >  CHIPAPA</option>
<option value="CHISENGU" >  CHISENGU</option>
<option value="JUMBE" >  JUMBE</option>
<option value="KAKUMBI" >  KAKUMBI</option>
<option value="KASAMANDA" >  KASAMANDA</option>
<option value="MALAMA" >  MALAMA</option>
<option value="MDIMA" >  MDIMA</option>
<option value="MNKHANYA" >  MNKHANYA</option>
<option value="MPHOMWA" >  MPHOMWA</option>
<option value="MSORO" >  MSORO</option>
<option value="NCHEKA" >  NCHEKA</option>
<option value="NSEFU" >  NSEFU</option>
<option value="NYAKATOKOLI" >  NYAKATOKOLI</option>
</select>

<select id="form_pulldown" ref={ward45} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NYIMBA")} >
<option value="" >Select Ward</option>
<option value="CHAMILALA" >  CHAMILALA</option>
<option value="CHINAMBI" >  CHINAMBI</option>
<option value="CHINSIMBWE" >  CHINSIMBWE</option>
<option value="CHIWEZA" >  CHIWEZA</option>
<option value="KALIWE" >  KALIWE</option>
<option value="KATIPA" >  KATIPA</option>
<option value="LUANGWA" >  LUANGWA</option>
<option value="LWEZI" >  LWEZI</option>
<option value="MOMBE" >  MOMBE</option>
<option value="MPHUNDWE" >  MPHUNDWE</option>
<option value="MSIMA" >  MSIMA</option>
<option value="MTILIZI" >  MTILIZI</option>
<option value="NGOZI" >  NGOZI</option>
<option value="NYIMBA" >  NYIMBA</option>
<option value="VIZIMUMBA" >  VIZIMUMBA</option>
</select>


<select id="form_pulldown" ref={ward46} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KAUMBWE")} >
<option value="" >Select Ward</option>
<option value="KANYANGA" >  KANYANGA</option>
<option value="KAUMBWE" >  KAUMBWE</option>
<option value="LUSINDE" >  LUSINDE</option>
<option value="MANJAZI" >  MANJAZI</option>
<option value="MANYANE" >  MANYANE</option>
</select>



<select id="form_pulldown" ref={ward47} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("PETAUKE")} >
<option value="" >Select Ward</option>
<option value="CHILIMANYAMA" >  CHILIMANYAMA</option>
<option value="KOVYANE" >  KOVYANE</option>
<option value="MBALA" >  MBALA</option>
<option value="MINGA" >  MINGA</option>
<option value="MSUMBAZI" >  MSUMBAZI</option>
<option value="NSIMBO" >  NSIMBO</option>
<option value="NYIKA" >  NYIKA</option>
<option value="ONGOLWE" >  ONGOLWE</option>
</select>

<select id="form_pulldown" ref={ward48} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KAPOCHE")} >
<option value="" >Select Ward</option>
<option value="CHAMAKUWI" >  CHAMAKUWI</option>
<option value="CHINGÔÇÖOMBE" >  CHINGÔÇÖOMBE</option>
<option value="KAMWAZA" >  KAMWAZA</option>
<option value="KAPOCHE" >  KAPOCHE</option>
<option value="KAPUNGWE" >  KAPUNGWE</option>
<option value="LUANDAZI" >  LUANDAZI</option>
<option value="MATAMBAZI" >  MATAMBAZI</option>
<option value="MWANGAILA" >  MWANGAILA</option>
<option value="NCHEMBWE" >  NCHEMBWE</option>
<option value="NCHINGILIZYA" >  NCHINGILIZYA</option>
<option value="SIWVA" >  SIWVA</option>
</select>




{/*-------------------------------------------------------*/}



<select id="form_pulldown" ref={ward49}  onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SINDA")} >
<option value="" >Select Ward</option>
<option value="CHILONGOZI" >CHILONGOZI</option>
<option value="CHITAWE" >CHITAWE</option>
<option value="CHIWUYU" >CHIWUYU</option>
<option value="KASANGAZI" >KASANGAZI</option>
<option value="MNGÔÇÖOMBA" >MNGÔÇÖOMBA</option>
<option value="MNYAMANZI" >MNYAMANZI</option>
<option value="NYAMASONKHO" >NYAMASONKHO</option>
<option value="SINDA" >SINDA</option>
</select>

<select id="form_pulldown" ref={ward50} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("VUBWI")} >
<option value="" >Select Ward</option>
<option value="CHIMPHANJE" >CHIMPHANJE</option>
<option value="CHISIYA" >CHISIYA</option>
<option value="MATEMBA" >MATEMBA</option>
<option value="MBANDE" >MBANDE</option>
<option value="MBOZI" >MBOZI</option>
<option value="MLAWE" >MLAWE</option>
<option value="SINDEMISALE" >SINDEMISALE</option>
<option value="VUBWI" >VUBWI</option>
<option value="ZOZWE" >ZOZWE</option>
</select>

<select id="form_pulldown" ref={ward51} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHEMBE")} >
<option value="" >Select Ward</option>
<option value="KAPWEPWE" >KAPWEPWE</option>
<option value="KASOMALWELA" >KASOMALWELA</option>
<option value="KUNDAMFUMU" >KUNDAMFUMU</option>
<option value="LUAPULA" >LUAPULA</option>
<option value="LUKOLA" >LUKOLA</option>
<option value="LUWO" >LUWO</option>
<option value="MUMFULA" >MUMFULA</option>
<option value="MUSHINGWA" >MUSHINGWA</option>
</select>

<select id="form_pulldown" ref={ward52} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHIENGE")} >
<option value="" >Select Ward</option>
<option value="CHIBAMBA" >CHIBAMBA</option>
<option value="CHIENGE" >CHIENGE</option>
<option value="CHIPAMBA" >CHIPAMBA</option>
<option value="CHIPUNGU" >CHIPUNGU</option>
<option value="CHITUNDA" >CHITUNDA</option>
<option value="CHITUTU" >CHITUTU</option>
<option value="IFUNA" >IFUNA</option>
<option value="KALOBWA" >KALOBWA</option>
<option value="KALUNGWISHI" >KALUNGWISHI</option>
<option value="KATETE" >KATETE</option>
<option value="LAMBWE CHOMBA" >LAMBWE CHOMBA</option>
<option value="LUAU" >LUAU</option>
<option value="LUNCHINDA" >LUNCHINDA</option>
<option value="MUNUNGA" >MUNUNGA</option>
<option value="MUNWA" >MUNWA</option>
</select>

<select id="form_pulldown" ref={ward53} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHIFUNABULI")} >
<option value="" >Select Ward</option>
<option value="CHIFUNABULI" >CHIFUNABULI</option>
<option value="CHINKUTILA" >CHINKUTILA</option>
<option value="CHISHI" >CHISHI</option>
<option value="KAFUMBO" >KAFUMBO</option>
<option value="KAPAMBA" >KAPAMBA</option>
<option value="KAPESHI" >KAPESHI</option>
<option value="KASABA" >KASABA</option>
<option value="KASANSA" >KASANSA</option>
<option value="KASONGOLE" >KASONGOLE</option>
<option value="LUBWE" >LUBWE</option>
<option value="MASONDE" >MASONDE</option>
<option value="MBABALA" >MBABALA</option>
<option value="MUBANSESHI" >MUBANSESHI</option>
</select>

<select id="form_pulldown" ref={ward54} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHIPILI")} >
<option value="" >Select Ward</option>
<option value="CHIBALASHI" >CHIBALASHI</option>
<option value="CHULU LUONGO" >CHULU LUONGO</option>
<option value="KABUTA" >KABUTA</option>
<option value="KANSHIMBA" >KANSHIMBA</option>
<option value="LUFUBU" >LUFUBU</option>
<option value="MAKABE" >MAKABE</option>
<option value="MUMBWE" >MUMBWE</option>
<option value="MUSUFYA" >MUSUFYA</option>
<option value="MWESHI" >MWESHI</option>
<option value="NALUPEMBE" >NALUPEMBE</option>
<option value="NKONGE" >NKONGE</option>
<option value="NSENGA" >NSENGA</option>
</select>

<select id="form_pulldown" ref={ward55} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KAWAMBWA")} >
<option value="" >Select Ward</option>
<option value="FISAKA" >FISAKA</option>
<option value="IYANGA" >IYANGA</option>
<option value="KALA" >KALA</option>
<option value="KAWAMBWA" >KAWAMBWA</option>
<option value="LUENA" >LUENA</option>
<option value="LUSHIBA" >LUSHIBA</option>
<option value="NG'ONA" >NG'ONA</option>
<option value="NTUMBACHUSHI" >NTUMBACHUSHI</option>
<option value="SENGA" >SENGA</option>
</select>

<select id="form_pulldown" ref={ward56} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("PAMBASHE")} >
<option value="" >Select Ward</option>
<option value="CHIBOTE" >CHIBOTE</option>
<option value="CHIKANDA" >CHIKANDA</option>
<option value="CHIMPILI" >CHIMPILI</option>
<option value="FILENGE" >FILENGE</option>
<option value="ILOMBE" >ILOMBE</option>
<option value="KABANSE" >KABANSE</option>
<option value="LUONGO" >LUONGO</option>
<option value="MULUNDA" >MULUNDA</option>
<option value="PAMBASHE" >PAMBASHE</option>
</select>

<select id="form_pulldown" ref={ward57} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUAPULA")} >
<option value="" >Select Ward</option>
<option value="CHUMBWE" >CHUMBWE</option>
<option value="ITALA" >ITALA</option>
<option value="LUBALE" >LUBALE</option>
<option value="LUNGA" >LUNGA</option>
<option value="MASHIBA" >MASHIBA</option>
<option value="MWESHI" >MWESHI</option>
<option value="NCHETA" >NCHETA</option>
<option value="NKUTILA" >NKUTILA</option>
<option value="NSALUSHI" >NSALUSHI</option>
<option value="SHINGA" >SHINGA</option>
</select>

<select id="form_pulldown" ref={ward58} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("BAHATI")} >
<option value="" >Select Ward</option>
<option value="CHIPOKA" >CHIPOKA</option>
<option value="CHOFOSHI" >CHOFOSHI</option>
<option value="KAMPEMBA" >KAMPEMBA</option>
<option value="KAOLE" >KAOLE</option>
<option value="KATANGISHI" >KATANGISHI</option>
<option value="MANSA" >MANSA</option>
<option value="MISAKALALA" >MISAKALALA</option>
<option value="MUSHIPASHI" >MUSHIPASHI</option>
<option value="MUTUNA" >MUTUNA</option>
<option value="MYULU" >MYULU</option>
</select>

<select id="form_pulldown"  onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MANSA CENTRAL")} >
<option value="" >Select Ward</option>
<option value="CHANSUNSU" >CHANSUNSU</option>
<option value="CHIBELEKA" >CHIBELEKA</option>
<option value="CHILYAPA" >CHILYAPA</option>
<option value="FIMPULU" >FIMPULU</option>
<option value="LUKANGABA" >LUKANGABA</option>
<option value="LWINGISHI" >LWINGISHI</option>
<option value="MUCHINKA" >MUCHINKA</option>
<option value="MULENSHI" >MULENSHI</option>
<option value="MUSABA" >MUSABA</option>
<option value="NAMWANDWE" >NAMWANDWE</option>
</select>

<select id="form_pulldown" ref={ward59} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MILENGE")} >
<option value="" >Select Ward</option>
<option value="CHIPUNDU" >CHIPUNDU</option>
<option value="FIBALALA" >FIBALALA</option>
<option value="FISHIKWA" >FISHIKWA</option>
<option value="KAPALALA" >KAPALALA</option>
<option value="KATENA" >KATENA</option>
<option value="LUSUMBWE" >LUSUMBWE</option>
<option value="LWELA" >LWELA</option>
<option value="MATONTOLA" >MATONTOLA</option>
<option value="MIKULA" >MIKULA</option>
<option value="MILAMBO" >MILAMBO</option>
<option value="MULUMBI" >MULUMBI</option>
<option value="MUMBOTUTA" >MUMBOTUTA</option>
<option value="NSAKA" >NSAKA</option>
<option value="NSUNGA" >NSUNGA</option>
<option value="SOKONTWE" >SOKONTWE</option>
</select>

<select id="form_pulldown" ref={ward60} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MWANSABOMBWE")} >
<option value="" >Select Ward</option>
<option value="CHIPITA" >CHIPITA</option>
<option value="KABALENGE" >KABALENGE</option>
<option value="KAKOSE" >KAKOSE</option>
<option value="KAYO" >KAYO</option>
<option value="KAZEMBE" >KAZEMBE</option>
<option value="LUFUBU" >LUFUBU</option>
<option value="MBERESHI" >MBERESHI</option>
<option value="MULELE" >MULELE</option>
<option value="MUNUSHI" >MUNUSHI</option>
<option value="MWANSABOMBWE" >MWANSABOMBWE</option>
<option value="PEMBE" >PEMBE</option>
<option value="SALANGA" >SALANGA</option>
</select>

<select id="form_pulldown" ref={ward61} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MAMBILIMA")} >
<option value="" >Select Ward</option>
<option value="CHANSHA" >CHANSHA</option>
<option value="CHIBEMBE" >CHIBEMBE</option>
<option value="KALANGA" >KALANGA</option>
<option value="LUNDASHI" >LUNDASHI</option>
<option value="MAMBILIMA" >MAMBILIMA</option>
<option value="MICHELO" >MICHELO</option>
<option value="MPASA" >MPASA</option>
<option value="MUNWA" >MUNWA</option>
<option value="MUSONDA" >MUSONDA</option>
<option value="NSOFI" >NSOFI</option>
</select>

<select id="form_pulldown" ref={ward62} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MWENSE")} >
<option value="" >Select Ward</option>
<option value="CHACHACHA" >CHACHACHA</option>
<option value="CHIWASHA" >CHIWASHA</option>
<option value="KAOMBE" >KAOMBE</option>
<option value="KAPAMBA" >KAPAMBA</option>
<option value="KAPELA" >KAPELA</option>
<option value="KASENGU" >KASENGU</option>
<option value="KATITI" >KATITI</option>
<option value="LUCHE" >LUCHE</option>
<option value="MWENSE" >MWENSE</option>
<option value="NKANGA" >NKANGA</option>
<option value="PEBEKABESA" >PEBEKABESA</option>
</select>

<select id="form_pulldown" ref={ward63} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NCHELENGE")} >
<option value="" >Select Ward</option>
<option value="CHILONGO" >CHILONGO</option>
<option value="CHISENGA" >CHISENGA</option>
<option value="ISOKWE" >ISOKWE</option>
<option value="KABUTA" >KABUTA</option>
<option value="KASAMBA" >KASAMBA</option>
<option value="KASHIKISHI" >KASHIKISHI</option>
<option value="KATOFYO" >KATOFYO</option>
<option value="KILWA" >KILWA</option>
<option value="MOFWE" >MOFWE</option>
<option value="MULWE" >MULWE</option>
<option value="MUNKOMBWE" >MUNKOMBWE</option>
<option value="MWATISHI" >MWATISHI</option>
<option value="NCHELENGE" >NCHELENGE</option>
<option value="NSEMBAISHE" >NSEMBAISHE</option>
<option value="SHABO" >SHABO</option>
</select>

<select id="form_pulldown" ref={ward64} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("BANGWEULU")} >
<option value="" >Select Ward</option>
<option value="CHIMANA" >CHIMANA</option>
<option value="ISAMBA" >ISAMBA</option>
<option value="KAPATA" >KAPATA</option>
<option value="KAPILIBILA" >KAPILIBILA</option>
<option value="KATANSHYA" >KATANSHYA</option>
<option value="LUFWISHI" >LUFWISHI</option>
<option value="LUMAMYA" >LUMAMYA</option>
<option value="LUPILI" >LUPILI</option>
<option value="MANO" >MANO</option>
<option value="MUSABA" >MUSABA</option>
</select>

<select id="form_pulldown" ref={ward65} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHILANGA")} >
<option value="" >Select Ward</option>
<option value="CHILANGA" >CHILANGA</option>
<option value="CHILONGOLO" >CHILONGOLO</option>
<option value="CHINYANJA" >CHINYANJA</option>
<option value="KALUNDU" >KALUNDU</option>
<option value="KASUPE" >KASUPE</option>
<option value="MONDENGWA" >MONDENGWA</option>
<option value="MOUNT MAKULU" >MOUNT MAKULU</option>
<option value="MWEMBESHI" >MWEMBESHI</option>
<option value="NAKACHENJE" >NAKACHENJE</option>
<option value="NAMALOMBWE" >NAMALOMBWE</option>
<option value="NEW FARMS" >NEW FARMS</option>
<option value="NYEMBA" >NYEMBA</option>
</select>

<select id="form_pulldown" ref={ward66} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHONGWE")} >
<option value="" >Select Ward</option>
<option value="CHAINDA" >CHAINDA</option>
<option value="CHALIMBANA" >CHALIMBANA</option>
<option value="CHINKULI" >CHINKULI</option>
<option value="CHONGWE" >CHONGWE</option>
<option value="KANAKANTAPA" >KANAKANTAPA</option>
<option value="KAPETE" >KAPETE</option>
<option value="KAPWAYAMBALE" >KAPWAYAMBALE</option>
<option value="KASENGA" >KASENGA</option>
<option value="KASISI" >KASISI</option>
<option value="KATOBA" >KATOBA</option>
<option value="LWIMBA" >LWIMBA</option>
<option value="MADIDO" >MADIDO</option>
<option value="MANYIKA" >MANYIKA</option>
<option value="MULENJE" >MULENJE</option>
<option value="MWALUMINA" >MWALUMINA</option>
<option value="NAKATINDI" >NAKATINDI</option>
<option value="NCHUTE" >NCHUTE</option>
<option value="NGWERERE" >NGWERERE</option>
<option value="NJOLWE" >NJOLWE</option>
<option value="NTANDABALE" >NTANDABALE</option>
<option value="PALABANA" >PALABANA</option>
</select>

<select id="form_pulldown" ref={ward67} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KAFUE")} >
<option value="" >Select Ward</option>
<option value="CHIFWEMA" >CHIFWEMA</option>
<option value="CHIKUPI" >CHIKUPI</option>
<option value="CHISAKILA" >CHISAKILA</option>
<option value="CHISANKANE" >CHISANKANE</option>
<option value="CHITENDE" >CHITENDE</option>
<option value="CHIYABA" >CHIYABA</option>
<option value="KABWEZA" >KABWEZA</option>
<option value="KAFUE" >KAFUE</option>
<option value="KAMBALE" >KAMBALE</option>
<option value="KASENJE" >KASENJE</option>
<option value="LUKOLONGO" >LUKOLONGO</option>
<option value="MAGOBA" >MAGOBA</option>
<option value="MALUNDU" >MALUNDU</option>
<option value="MATANDA" >MATANDA</option>
<option value="MUNGU" >MUNGU</option>
<option value="SHABUSALE" >SHABUSALE</option>
<option value="SHIKOSWE" >SHIKOSWE</option>
<option value="SHIMABALA" >SHIMABALA</option>
</select>

<select id="form_pulldown" ref={ward68} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("FEIRA")} >
<option value="" >Select Ward</option>
<option value="CHIKOMA" >CHIKOMA</option>
<option value="CHIRIWE" >CHIRIWE</option>
<option value="DZALO" >DZALO</option>
<option value="KABOWO" >KABOWO</option>
<option value="KALULUZI" >KALULUZI</option>
<option value="KAPOCHE" >KAPOCHE</option>
<option value="KATONDWE" >KATONDWE</option>
<option value="KAUNGA" >KAUNGA</option>
<option value="KAVUULA" >KAVUULA</option>
<option value="LUNYA" >LUNYA</option>
<option value="MANDOMBE" >MANDOMBE</option>
<option value="MANKHOKWE" >MANKHOKWE</option>
<option value="MBURUMA" >MBURUMA</option>
<option value="M'KALIVA" >M'KALIVA</option>
<option value="MPHUKA" >MPHUKA</option>
<option value="MWALILIA" >MWALILIA</option>
<option value="PHWAZI" >PHWAZI</option>
</select>

<select id="form_pulldown" ref={ward69} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHAWAMA")} >
<option value="" >Select Ward</option>
<option value="CHAWAMA" >CHAWAMA</option>
<option value="JOHN HOWARD" >JOHN HOWARD</option>
<option value="LILAYI" >LILAYI</option>
<option value="NKOLOMA" >NKOLOMA</option>
</select>

<select id="form_pulldown" ref={ward70} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KANYAMA")} >
<option value="" >Select Ward</option>
<option value="CHILENJE" >CHILENJE</option>
<option value="KABWATA" >KABWATA</option>
<option value="KAMULANGA" >KAMULANGA</option>
<option value="KAMWALA" >KAMWALA</option>
<option value="LIBALA" >LIBALA</option>
<option value="CHINIKA" >CHINIKA</option>
<option value="GARDEN PARK" >GARDEN PARK</option>
<option value="HARRY MWANGA NKUMBULA" >HARRY MWANGA NKUMBULA</option>
<option value="KANYAMA" >KANYAMA</option>
<option value="MAKENI VILLA" >MAKENI VILLA</option>
<option value="MUNKOLO" >MUNKOLO</option>
</select>

<select id="form_pulldown" ref={ward71} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUSAKA CENTRAL")} >
<option value="" >Select Ward</option>
<option value="INDEPENDENCE" >INDEPENDENCE</option>
<option value="KABULONGA" >KABULONGA</option>
<option value="LUBWA" >LUBWA</option>
<option value="SILWIZYA" >SILWIZYA</option>
</select>

<select id="form_pulldown" ref={ward72} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MANDEVU")} >
<option value="" >Select Ward</option>
<option value="CHAISA" >CHAISA</option>
<option value="JUSTIN KABWE" >JUSTIN KABWE</option>
<option value="KABANANA" >KABANANA</option>
<option value="MPULUNGU" >MPULUNGU</option>
<option value="MULUNGUSHI" >MULUNGUSHI</option>
<option value="NGWERERE" >NGWERERE</option>
<option value="RAPHAEL CHOTA" >RAPHAEL CHOTA</option>
<option value="ROMA" >ROMA</option>
</select>

<select id="form_pulldown" ref={ward73} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MUNALI")} >
<option value="" >Select Ward</option>
<option value="KAPWEPWE" >KAPWEPWE</option>
<option value="LIMA" >LIMA</option>
<option value="MATERO" >MATERO</option>
<option value="MUCHINGA" >MUCHINGA</option>
<option value="MWEMBESHI" >MWEMBESHI</option>
<option value="CHAINDA" >CHAINDA</option>
<option value="CHAKUNKULA" >CHAKUNKULA</option>
<option value="KALIKILIKI" >KALIKILIKI</option>
<option value="KALINGALINGA" >KALINGALINGA</option>
<option value="MTENDERE" >MTENDERE</option>
<option value="MUNALI" >MUNALI</option>
</select>

<select id="form_pulldown" ref={ward74} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("RUFUNSA")} >
<option value="" >Select Ward</option>
<option value="BUNDA_BUNDA" >BUNDA_BUNDA</option>
<option value="CHAMULIMBA" >CHAMULIMBA</option>
<option value="CHINTIMBWI" >CHINTIMBWI</option>
<option value="KABUYU" >KABUYU</option>
<option value="KANKUMBA" >KANKUMBA</option>
<option value="MANKHANDA" >MANKHANDA</option>
<option value="MULAMBA" >MULAMBA</option>
<option value="MWACHILELE" >MWACHILELE</option>
<option value="NYAMANONGO" >NYAMANONGO</option>
<option value="NYANGWENA" >NYANGWENA</option>
<option value="RUFUNSA" >RUFUNSA</option>
<option value="SHIKABETA" >SHIKABETA</option>
</select>

<select id="form_pulldown" ref={ward75} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHINSALI")} >
<option value="" >Select Ward</option>
<option value="CHAMBESHI" >CHAMBESHI</option>
<option value="CHILINDA" >CHILINDA</option>
<option value="CHILUNDA" >CHILUNDA</option>
<option value="CHINSALI" >CHINSALI</option>
<option value="CHIPANGA" >CHIPANGA</option>
<option value="CHUNGA" >CHUNGA</option>
<option value="ICHINGA" >ICHINGA</option>
<option value="ITAPA" >ITAPA</option>
<option value="ITUNTWE" >ITUNTWE</option>
<option value="KAUNGA" >KAUNGA</option>
<option value="LUBU" >LUBU</option>
<option value="LUBWA" >LUBWA</option>
<option value="MALALO" >MALALO</option>
<option value="MIKUNKU" >MIKUNKU</option>
<option value="MILEMBA" >MILEMBA</option>
<option value="MUNWAKUBILI" >MUNWAKUBILI</option>
<option value="NKAKULA" >NKAKULA</option>
</select>

<select id="form_pulldown" ref={ward76} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("ISOKA")} >
<option value="" >Select Ward</option>
<option value="CHINYONGA" >CHINYONGA</option>
<option value="ITUKUTA" >ITUKUTA</option>
<option value="KABANDAMA" >KABANDAMA</option>
<option value="KALUNGU" >KALUNGU</option>
<option value="KANTENSHYA" >KANTENSHYA</option>
<option value="KANYALA" >KANYALA</option>
<option value="KAPILILONGA" >KAPILILONGA</option>
<option value="KASOKA" >KASOKA</option>
<option value="KAWENGA" >KAWENGA</option>
<option value="LUANGWA" >LUANGWA</option>
<option value="MILONGO" >MILONGO</option>
<option value="MPUNGU" >MPUNGU</option>
<option value="NKOMBWA" >NKOMBWA</option>
<option value="SANSAMWENJE" >SANSAMWENJE</option>
</select>

<select id="form_pulldown" ref={ward77} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KANCHIBIYA")} >
<option value="" >Select Ward</option>
<option value="CHAMBESHI" >CHAMBESHI</option>
<option value="CHEWE SHIMFWAMBA" >CHEWE SHIMFWAMBA</option>
<option value="CHIBWA" >CHIBWA</option>
<option value="CHINAMA" >CHINAMA</option>
<option value="LUBALESHI" >LUBALESHI</option>
<option value="LULINGILA" >LULINGILA</option>
<option value="MANSHA" >MANSHA</option>
<option value="MBATI" >MBATI</option>
<option value="MUMBUBU" >MUMBUBU</option>
<option value="MUNIKASHI" >MUNIKASHI</option>
</select>

<select id="form_pulldown" ref={ward78} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MFUWE")} >
<option value="" >Select Ward</option>
<option value="CHIKANDA" >CHIKANDA</option>
<option value="LUKULU" >LUKULU</option>
<option value="LULIMALA" >LULIMALA</option>
<option value="LUPAMBASHI" >LUPAMBASHI</option>
<option value="MUPAMADZI" >MUPAMADZI</option>
<option value="MUTINDO" >MUTINDO</option>
</select>

<select id="form_pulldown" ref={ward79} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MAFINGA")} >
<option value="" >Select Ward</option>
<option value="BEMBA" >BEMBA</option>
<option value="KAKOMA" >KAKOMA</option>
<option value="KALANGA" >KALANGA</option>
<option value="LUHOKA" >LUHOKA</option>
<option value="MAFINGA" >MAFINGA</option>
<option value="MAHOBE" >MAHOBE</option>
<option value="MUKUTU" >MUKUTU</option>
<option value="MULULU" >MULULU</option>
<option value="MUSIPIZI" >MUSIPIZI</option>
<option value="NTONGA" >NTONGA</option>
<option value="SENJE" >SENJE</option>
<option value="THENDERE" >THENDERE</option>
<option value="VUMBO" >VUMBO</option>
</select>

<select id="form_pulldown" ref={ward80} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MPIKA")} >
<option value="" >Select Ward</option>
<option value="CHIFUNGWE" >CHIFUNGWE</option>
<option value="CHIPEMBELE" >CHIPEMBELE</option>
<option value="CHISHIBESONDE" >CHISHIBESONDE</option>
<option value="KAPAMBA" >KAPAMBA</option>
<option value="LUBAMBALA" >LUBAMBALA</option>
<option value="LWITIKILA" >LWITIKILA</option>
<option value="MUCHINGA" >MUCHINGA</option>
<option value="MUKUNGWA" >MUKUNGWA</option>
<option value="MUSAKANYA" >MUSAKANYA</option>
<option value="MUTAMBA" >MUTAMBA</option>
<option value="MUTEKWE" >MUTEKWE</option>
<option value="NACHIKUFU" >NACHIKUFU</option>
</select>

<select id="form_pulldown" ref={ward81} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NAKONDE")} >
<option value="" >Select Ward</option>
<option value="CHIWANZA" >CHIWANZA</option>
<option value="IKUMBI" >IKUMBI</option>
<option value="ILONDA" >ILONDA</option>
<option value="ISUNDA" >ISUNDA</option>
<option value="LUCHINDE" >LUCHINDE</option>
<option value="MPANDE" >MPANDE</option>
<option value="MUKULIKA" >MUKULIKA</option>
<option value="MULALO" >MULALO</option>
<option value="MUSELE" >MUSELE</option>
<option value="MUSYANI" >MUSYANI</option>
<option value="MWANGA" >MWANGA</option>
<option value="NAKONDE" >NAKONDE</option>
<option value="NG'UMBA" >NG'UMBA</option>
<option value="OLD FIFE" >OLD FIFE</option>
<option value="POPOMOZI" >POPOMOZI</option>
</select>

<select id="form_pulldown" ref={ward82} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SHIWANG'ANDU")} >
<option value="" >Select Ward</option>
<option value="CHAMUSENGA" >CHAMUSENGA</option>
<option value="CHANDAULA" >CHANDAULA</option>
<option value="CHIBINDA" >CHIBINDA</option>
<option value="CHIMPUNDU" >CHIMPUNDU</option>
<option value="ICHINGO" >ICHINGO</option>
<option value="KALEBE" >KALEBE</option>
<option value="KULAMWELE" >KULAMWELE</option>
<option value="LUKALASHI" >LUKALASHI</option>
<option value="MANSHYA" >MANSHYA</option>
<option value="MAYEMBE" >MAYEMBE</option>
<option value="MUCHINGA" >MUCHINGA</option>
<option value="MUKUMBI" >MUKUMBI</option>
<option value="MWAMBWA" >MWAMBWA</option>
<option value="MWICHE" >MWICHE</option>
<option value="MWILA KABUSWE" >MWILA KABUSWE</option>
<option value="NKULUNGWE" >NKULUNGWE</option>
<option value="NYIMBWE" >NYIMBWE</option>
</select>

<select id="form_pulldown" ref={ward83} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHILUBI")} >
<option value="" >Select Ward</option>
<option value="BULILO" >BULILO</option>
<option value="BUMBA" >BUMBA</option>
<option value="CHIFWENGE" >CHIFWENGE</option>
<option value="CHILOBA" >CHILOBA</option>
<option value="CHINKUNDU" >CHINKUNDU</option>
<option value="CHISHIBA" >CHISHIBA</option>
<option value="CHISUPA" >CHISUPA</option>
<option value="KAMBASHI" >KAMBASHI</option>
<option value="KANAMA" >KANAMA</option>
<option value="KANCHINDI" >KANCHINDI</option>
<option value="KAPOKA" >KAPOKA</option>
<option value="KASHITU" >KASHITU</option>
<option value="KATAMBA" >KATAMBA</option>
<option value="KAWENA" >KAWENA</option>
<option value="LUANGWA" >LUANGWA</option>
<option value="LUMFWI" >LUMFWI</option>
<option value="LWENDA" >LWENDA</option>
<option value="MOFU" >MOFU</option>
<option value="MPANSHYA" >MPANSHYA</option>
<option value="MUBEMBA" >MUBEMBA</option>
<option value="MULANDA" >MULANDA</option>
<option value="MUTEKA" >MUTEKA</option>
<option value="NDELA" >NDELA</option>
<option value="NGUNI" >NGUNI</option>
</select>

<select id="form_pulldown" ref={ward84} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KAPUTA")} >
<option value="" >Select Ward</option>
<option value="CHIPILI" >CHIPILI</option>
<option value="CHISOKO" >CHISOKO</option>
<option value="CHITANDALA" >CHITANDALA</option>
<option value="CHIYILUNDA" >CHIYILUNDA</option>
<option value="CHOMA" >CHOMA</option>
<option value="KALEULU" >KALEULU</option>
<option value="KALUNGWISHI" >KALUNGWISHI</option>
<option value="KAPULWA" >KAPULWA</option>
<option value="KAYAMBA" >KAYAMBA</option>
<option value="LUBENDWA" >LUBENDWA</option>
<option value="LUNTOMFWE" >LUNTOMFWE</option>
<option value="MIYONGA" >MIYONGA</option>
<option value="MOFWE" >MOFWE</option>
<option value="MOWA" >MOWA</option>
<option value="MUKONGE" >MUKONGE</option>
<option value="MWAWE" >MWAWE</option>
<option value="NKONTA" >NKONTA</option>
</select>

<select id="form_pulldown" ref={ward85} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KASAMA CENTRAL")} >
<option value="" >Select Ward</option>
<option value="BULULU" >BULULU</option>
<option value="BUSEKO" >BUSEKO</option>
<option value="CHILUNGA" >CHILUNGA</option>
<option value="ITUNA" >ITUNA</option>
<option value="JULIA CHIKAMONEKA" >JULIA CHIKAMONEKA</option>
<option value="KASENGA" >KASENGA</option>
<option value="LUKULU" >LUKULU</option>
<option value="LUKUPA" >LUKUPA</option>
<option value="MULILANSOLO" >MULILANSOLO</option>
</select>

<select id="form_pulldown" ref={ward86} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUKASHYA")} >
<option value="" >Select Ward</option>
<option value="CHIBA" >CHIBA</option>
<option value="CHIBUNDU" >CHIBUNDU</option>
<option value="CHUMBA" >CHUMBA</option>
<option value="KAPANDA" >KAPANDA</option>
<option value="KAPONGOLO" >KAPONGOLO</option>
<option value="KUPUMAULA" >KUPUMAULA</option>
<option value="LUALUO" >LUALUO</option>
<option value="LUSENGA" >LUSENGA</option>
<option value="MUKANGA" >MUKANGA</option>
<option value="MUSOWA" >MUSOWA</option>
</select>

<select id="form_pulldown" ref={ward87} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUNTE")} >
<option value="" >Select Ward</option>
<option value="BWANDELA" >BWANDELA</option>
<option value="CHEWE" >CHEWE</option>
<option value="ISENGA" >ISENGA</option>
<option value="KALUNGWISHI" >KALUNGWISHI</option>
<option value="KANYANTA" >KANYANTA</option>
<option value="KASANSHI" >KASANSHI</option>
<option value="LUANGWA" >LUANGWA</option>
<option value="LUBUSHI" >LUBUSHI</option>
<option value="LUNTE" >LUNTE</option>
<option value="MALAILA" >MALAILA</option>
<option value="MALAMBWA" >MALAMBWA</option>
<option value="MASONDE" >MASONDE</option>
<option value="MYANGALUBA" >MYANGALUBA</option>
<option value="NCHELENJE" >NCHELENJE</option>
</select>

<select id="form_pulldown" ref={ward88} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUPOSOSHI")} >
<option value="" >Select Ward</option>
<option value="BWALINDE" >BWALINDE</option>
<option value="IBALE" >IBALE</option>
<option value="ILAMBO" >ILAMBO</option>
<option value="INTANDASHI" >INTANDASHI</option>
<option value="KAELA" >KAELA</option>
<option value="KAFINSA" >KAFINSA</option>
<option value="KALINGA" >KALINGA</option>
<option value="KAMPEMBA" >KAMPEMBA</option>
<option value="KATILYE" >KATILYE</option>
<option value="LUBWA" >LUBWA</option>
<option value="MUFILI" >MUFILI</option>
<option value="MULALASHI" >MULALASHI</option>
<option value="MUNSHINGA" >MUNSHINGA</option>
</select>

<select id="form_pulldown" ref={ward89} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUBANSENSHI")} >
<option value="" >Select Ward</option>
<option value="CHIFWILE" >CHIFWILE</option>
<option value="CHULUNGOMA" >CHULUNGOMA</option>
<option value="IPUSUKILO" >IPUSUKILO</option>
<option value="ISANGANO" >ISANGANO</option>
<option value="ISANSA" >ISANSA</option>
<option value="KATOPOLA" >KATOPOLA</option>
<option value="LUKUTA" >LUKUTA</option>
<option value="LWATA" >LWATA</option>
<option value="MASONDE" >MASONDE</option>
<option value="MUSHISHE" >MUSHISHE</option>
<option value="MUSHITU-WAMBOO" >MUSHITU-WAMBOO</option>
<option value="MWELA WAMANGU" >MWELA WAMANGU</option>
<option value="NAMUKOLO" >NAMUKOLO</option>
</select>

<select id="form_pulldown" ref={ward90} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MBALA")} >
<option value="" >Select Ward</option>
<option value="INTALA" >INTALA</option>
<option value="KALAMBO FALLS" >KALAMBO FALLS</option>
<option value="KAWIMBE" >KAWIMBE</option>
<option value="KAZIMOLWA" >KAZIMOLWA</option>
<option value="LWANDI" >LWANDI</option>
<option value="MOTOMOTO" >MOTOMOTO</option>
<option value="MWAMBA" >MWAMBA</option>
<option value="MWAMBEZI" >MWAMBEZI</option>
<option value="NSUNZU" >NSUNZU</option>
</select>

<select id="form_pulldown" ref={ward91} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MPOROKOSO")} >
<option value="" >Select Ward</option>
<option value="CHIKULU" >CHIKULU</option>
<option value="CHIMBOFUMA" >CHIMBOFUMA</option>
<option value="CHIMPOLONGE" >CHIMPOLONGE</option>
<option value="CHISHAMWAMBA" >CHISHAMWAMBA</option>
<option value="KAPUMO" >KAPUMO</option>
<option value="LUMANGWE" >LUMANGWE</option>
<option value="MABALE" >MABALE</option>
<option value="MIKOMBA" >MIKOMBA</option>
<option value="MUCHINGA" >MUCHINGA</option>
<option value="MUMBULAMA" >MUMBULAMA</option>
<option value="MUTOTOSHI" >MUTOTOSHI</option>
<option value="NJALAMIMBA" >NJALAMIMBA</option>
</select>

<select id="form_pulldown" ref={ward92} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MPULUNGU")} >
<option value="" >Select Ward</option>
<option value="CHIBULULA" >CHIBULULA</option>
<option value="CHILUMBA" >CHILUMBA</option>
<option value="CHISHA" >CHISHA</option>
<option value="CHITMBWA" >CHITMBWA</option>
<option value="ISOKO" >ISOKO</option>
<option value="ISUNGA" >ISUNGA</option>
<option value="ITIMBWE" >ITIMBWE</option>
<option value="IYENDWE" >IYENDWE</option>
<option value="KAPEMBWA" >KAPEMBWA</option>
<option value="LWAMBAZI" >LWAMBAZI</option>
<option value="MANKONGA" >MANKONGA</option>
<option value="MPULUNGU CENTRAL" >MPULUNGU CENTRAL</option>
<option value="MUMILA" >MUMILA</option>
<option value="MUSENGENZI" >MUSENGENZI</option>
<option value="NAMUKALE" >NAMUKALE</option>
<option value="TANGANYIKA" >TANGANYIKA</option>
<option value="VYAMBA" >VYAMBA</option>
</select>


<select id="form_pulldown" ref={ward93} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MALOLE")} >
<option value="" >Select Ward</option>
<option value="CHAMBESHI" >CHAMBESHI</option>
<option value="CHAMFUBU" >CHAMFUBU</option>
<option value="FIBWE" >FIBWE</option>
<option value="FUBE" >FUBE</option>
<option value="IYAYA" >IYAYA</option>
<option value="KABISHA" >KABISHA</option>
<option value="KALUNGU" >KALUNGU</option>
<option value="KATUMBA" >KATUMBA</option>
<option value="LUBALA" >LUBALA</option>
<option value="LUCHEWE" >LUCHEWE</option>
<option value="MABULA" >MABULA</option>
<option value="MFINSHE" >MFINSHE</option>
<option value="MPANDA" >MPANDA</option>
<option value="MUNGWI" >MUNGWI</option>
<option value="NGULULA" >NGULULA</option>
</select>


<select id="form_pulldown" ref={ward94} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHIMBAMILONGA")} >
<option value="" >Select Ward</option>
<option value="CHISHELA" >CHISHELA</option>
<option value="CHISHI" >CHISHI</option>
<option value="CHUBO" >CHUBO</option>
<option value="FUNGWE" >FUNGWE</option>
<option value="KAKOMA" >KAKOMA</option>
<option value="KAKUSU" >KAKUSU</option>
<option value="KAMPINDA" >KAMPINDA</option>
<option value="KAPISHA" >KAPISHA</option>
<option value="KASHIKISHI" >KASHIKISHI</option>
<option value="KATWATWA" >KATWATWA</option>
<option value="LUNSANGWE" >LUNSANGWE</option>
<option value="MIKOSE" >MIKOSE</option>
<option value="MUKUBWE" >MUKUBWE</option>
<option value="MULULU" >MULULU</option>
<option value="MUNWA" >MUNWA</option>
<option value="MWAMBESHI" >MWAMBESHI</option>
<option value="NSUMBU" >NSUMBU</option>
</select>


<select id="form_pulldown" ref={ward95} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SENGA HILL")} >
<option value="" >Select Ward</option>
<option value="CHELA" >CHELA</option>
<option value="CHIMBILI" >CHIMBILI</option>
<option value="CHINYIKA" >CHINYIKA</option>
<option value="CHOZI" >CHOZI</option>
<option value="IPEMBE" >IPEMBE</option>
<option value="LAPISHA" >LAPISHA</option>
<option value="LUOMBE" >LUOMBE</option>
<option value="MALAMBA" >MALAMBA</option>
<option value="MUKOLOLO" >MUKOLOLO</option>
<option value="MWILUZI" >MWILUZI</option>
</select>


<select id="form_pulldown" ref={ward96} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHAVUMA")} >
<option value="" >Select Ward</option>
<option value="CHAMBI MANDALO" >CHAMBI MANDALO</option>
<option value="CHAVUMA CENTRAL" >CHAVUMA CENTRAL</option>
<option value="CHIVOMBO MBALANGO" >CHIVOMBO MBALANGO</option>
<option value="CHIYEKE" >CHIYEKE</option>
<option value="KAKHOMA" >KAKHOMA</option>
<option value="KALOMBO KAMISAMBA" >KALOMBO KAMISAMBA</option>
<option value="KAMBUYA MUKELANGOMBE" >KAMBUYA MUKELANGOMBE</option>
<option value="LINGELENGENDA CHINWANDUMBA" >LINGELENGENDA CHINWANDUMBA</option>
<option value="LINGUNDU KAYINDA" >LINGUNDU KAYINDA</option>
<option value="LUKOLWE MUSUNGA" >LUKOLWE MUSUNGA</option>
<option value="NGUVU MUKUKU" >NGUVU MUKUKU</option>
<option value="NYAMBINGILA" >NYAMBINGILA</option>
<option value="NYATANDA" >NYATANDA</option>
<option value="SANJONGO MAVILI" >SANJONGO MAVILI</option>
<option value="SEWE MUNGOLE" >SEWE MUNGOLE</option>
</select>


<select id="form_pulldown" ref={ward97} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("IKELENGE")} >
<option value="" >Select Ward</option>
<option value="CHANACHAMUHING'A" >CHANACHAMUHING'A</option>
<option value="IKELENG'I" >IKELENG'I</option>
<option value="JIMBE" >JIMBE</option>
<option value="KAFWEKU" >KAFWEKU</option>
<option value="LWAKELA" >LWAKELA</option>
<option value="MUKANG'ALA" >MUKANG'ALA</option>
<option value="MWILOMBI" >MWILOMBI</option>
<option value="MWININYILAMBA" >MWININYILAMBA</option>
<option value="NYAKASEYA" >NYAKASEYA</option>
<option value="SAKEJI" >SAKEJI</option>
</select>


<select id="form_pulldown" ref={ward98} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KABOMPO")} >
<option value="" >Select Ward</option>
<option value="CHIFUWE" >CHIFUWE</option>
<option value="CHIKENGE" >CHIKENGE</option>
<option value="CHIKONKWELO" >CHIKONKWELO</option>
<option value="KABOMPO" >KABOMPO</option>
<option value="KABULAMEMA" >KABULAMEMA</option>
<option value="KALWILO" >KALWILO</option>
<option value="KAMAFWAFWA" >KAMAFWAFWA</option>
<option value="KAMISAMBA" >KAMISAMBA</option>
<option value="KAMISOMBO" >KAMISOMBO</option>
<option value="KATUVA" >KATUVA</option>
<option value="KAYOMBO" >KAYOMBO</option>
<option value="LITOYA" >LITOYA</option>
<option value="LULI" >LULI</option>
<option value="LUNYIWE" >LUNYIWE</option>
<option value="MAVEVE" >MAVEVE</option>
<option value="MUMBEJI" >MUMBEJI</option>
<option value="NKULWASHI" >NKULWASHI</option>
</select>


<select id="form_pulldown" ref={ward99} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KALUMBILA")} >
<option value="" >Select Ward</option>
<option value="CHITUNG'U" >CHITUNG'U</option>
<option value="CHOVWE" >CHOVWE</option>
<option value="KIBANZA" >KIBANZA</option>
<option value="KISASA" >KISASA</option>
<option value="MATEBO" >MATEBO</option>
<option value="MUKUMBI" >MUKUMBI</option>
<option value="MUMBEZHI" >MUMBEZHI</option>
<option value="MUMENA" >MUMENA</option>
<option value="MUSELE" >MUSELE</option>
<option value="MWAJIMAMBWE" >MWAJIMAMBWE</option>
<option value="SHILENDA" >SHILENDA</option>
<option value="WABITUWO" >WABITUWO</option>
</select>


<select id="form_pulldown" ref={ward100} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KASEMPA")} >
<option value="" >Select Ward</option>
<option value="DENGWE" >DENGWE</option>
<option value="INGWE" >INGWE</option>
<option value="JIFUMPA" >JIFUMPA</option>
<option value="KAIMBWE" >KAIMBWE</option>
<option value="KALOMBE" >KALOMBE</option>
<option value="KAMAKECHI" >KAMAKECHI</option>
<option value="KAMAKUKU" >KAMAKUKU</option>
<option value="KAMATETE" >KAMATETE</option>
<option value="KAMUSONGOLWA" >KAMUSONGOLWA</option>
<option value="KANONGO" >KANONGO</option>
<option value="KANTENDA" >KANTENDA</option>
<option value="KELONGWA" >KELONGWA</option>
<option value="KIKONKOMENE" >KIKONKOMENE</option>
<option value="LUBOFU" >LUBOFU</option>
<option value="MAAKO" >MAAKO</option>
<option value="MPUNGU" >MPUNGU</option>
<option value="MUKEMA" >MUKEMA</option>
<option value="MUKINDA" >MUKINDA</option>
<option value="MUKUNASHI" >MUKUNASHI</option>
<option value="NJENGA" >NJENGA</option>
<option value="NKENYAUNA" >NKENYAUNA</option>
<option value="NSELAUKE" >NSELAUKE</option>
<option value="NYOKA" >NYOKA</option>
<option value="SHIBENDE" >SHIBENDE</option>
</select>


<select id="form_pulldown" ref={ward101} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MUFUMBWE")} >
<option value="" >Select Ward</option>
<option value="CHIFUWE NORTH" >CHIFUWE NORTH</option>
<option value="CHITEVE" >CHITEVE</option>
<option value="CHONGO" >CHONGO</option>
<option value="DIHAMBA" >DIHAMBA</option>
<option value="KACHIKENGE" >KACHIKENGE</option>
<option value="KASAMBA" >KASAMBA</option>
<option value="KASHINAKAJI" >KASHINAKAJI</option>
<option value="KAULA" >KAULA</option>
<option value="KAWANDA" >KAWANDA</option>
<option value="LOLOMA" >LOLOMA</option>
<option value="LUNSONG'WA" >LUNSONG'WA</option>
<option value="MANYINGA" >MANYINGA</option>
<option value="MUKOSHO" >MUKOSHO</option>
<option value="SIKUFELE" >SIKUFELE</option>
<option value="CHIZELA" >CHIZELA</option>
<option value="KABIPUPU" >KABIPUPU</option>
<option value="KALAMBU" >KALAMBU</option>
<option value="KALENGWA" >KALENGWA</option>
<option value="KAMABUTA" >KAMABUTA</option>
<option value="KAMINZEKENZEKE" >KAMINZEKENZEKE</option>
<option value="KASHIMA EAST" >KASHIMA EAST</option>
<option value="KASHIMA WEST" >KASHIMA WEST</option>
<option value="KILALE" >KILALE</option>
<option value="KINKONGE" >KINKONGE</option>
<option value="LALAFUTA" >LALAFUTA</option>
<option value="MATUSHI" >MATUSHI</option>
<option value="MILUJI" >MILUJI</option>
<option value="MUNYAMBALA" >MUNYAMBALA</option>
<option value="MUSHIMA" >MUSHIMA</option>
<option value="MUSONWEJI" >MUSONWEJI</option>
<option value="SHIMPANDANGA" >SHIMPANDANGA</option>
<option value="SHUKWE" >SHUKWE</option>
</select>


<select id="form_pulldown" ref={ward102} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MWINILUNGA")} >
<option value="" >Select Ward</option>
<option value="KALILELE" >KALILELE</option>
<option value="KANGWENA" >KANGWENA</option>
<option value="KIKOLA" >KIKOLA</option>
<option value="KILUMBA" >KILUMBA</option>
<option value="MAPUNGA" >MAPUNGA</option>
<option value="MUJIMANZOVU" >MUJIMANZOVU</option>
<option value="MULONGA" >MULONGA</option>
<option value="MUSAKA" >MUSAKA</option>
<option value="CHIBWIKA" >CHIBWIKA</option>
<option value="CHISASA" >CHISASA</option>
<option value="KABANDA" >KABANDA</option>
<option value="KAKOMA" >KAKOMA</option>
<option value="KAMAPANDA" >KAMAPANDA</option>
<option value="KAMPEMBA" >KAMPEMBA</option>
<option value="KANONGESHA" >KANONGESHA</option>
<option value="KANYAMA" >KANYAMA</option>
<option value="KANYIKOMBOSHI" >KANYIKOMBOSHI</option>
<option value="KANZENZI" >KANZENZI</option>
<option value="KAPUNDU" >KAPUNDU</option>
<option value="KASAMPULA" >KASAMPULA</option>
<option value="KAWIKU" >KAWIKU</option>
<option value="LUMWANA" >LUMWANA</option>
<option value="MAKUYA" >MAKUYA</option>
<option value="MUDANYAMA" >MUDANYAMA</option>
<option value="MULUMBI" >MULUMBI</option>
<option value="MUNDWIJI" >MUNDWIJI</option>
<option value="NTAMBU" >NTAMBU</option>
<option value="SAILUNGA" >SAILUNGA</option>
<option value="SAMUTEBA" >SAMUTEBA</option>
</select>


<select id="form_pulldown" ref={ward103} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SOLWEZI CENTRAL")} >
<option value="" >Select Ward</option>
<option value="KAMALAMBA" >KAMALAMBA</option>
<option value="KAPIJIMPANGA" >KAPIJIMPANGA</option>
<option value="KAZHIBA" >KAZHIBA</option>
<option value="KIFUBWA" >KIFUBWA</option>
<option value="KIMALE" >KIMALE</option>
<option value="KIMASALA" >KIMASALA</option>
<option value="KIVUKU" >KIVUKU</option>
<option value="KYAFUKUMA" >KYAFUKUMA</option>
<option value="KYALALANKUBA" >KYALALANKUBA</option>
<option value="KYAWAMA" >KYAWAMA</option>
<option value="SANDANG'OMBE" >SANDANG'OMBE</option>
<option value="TUMVWANG'ANAI" >TUMVWANG'ANAI</option>
</select>


<select id="form_pulldown" ref={ward104} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("ZAMBEZI WEST")} >
<option value="" >Select Ward</option>
<option value="CHILENGÔÇÖA CHIZENZI" >CHILENGÔÇÖA CHIZENZI</option>
<option value="CHITOLOKI" >CHITOLOKI</option>
<option value="DIPALATA" >DIPALATA</option>
<option value="KASESI CHIVWEJI" >KASESI CHIVWEJI</option>
<option value="LUNKUNYI" >LUNKUNYI</option>
<option value="LWITADI LWATEMBU" >LWITADI LWATEMBU</option>
<option value="MPIDI KAKONGÔÇÖA" >MPIDI KAKONGÔÇÖA</option>
<option value="MUKANDA NKUNDA" >MUKANDA NKUNDA</option>
<option value="NYAKULENG'A" >NYAKULENG'A</option>
<option value="ZAMBEZI" >ZAMBEZI</option>
<option value="LIKUNGU" >LIKUNGU</option>
<option value="LIYOVU" >LIYOVU</option>
<option value="MAPACHI CHINYINGI" >MAPACHI CHINYINGI</option>
<option value="MATONDO NYACHIKAYI" >MATONDO NYACHIKAYI</option>
<option value="MUYEMBE" >MUYEMBE</option>
<option value="MWANGE NYAWANDA" >MWANGE NYAWANDA</option>
</select>

<select id="form_pulldown" ref={ward105} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHIKANKATA")} >
<option value="" >Select Ward</option>
<option value="CHAKANZA" >CHAKANZA</option>
<option value="CHIKANI" >CHIKANI</option>
<option value="CHIKOMBOLA" >CHIKOMBOLA</option>
<option value="CHITETE" >CHITETE</option>
<option value="KASENGO" >KASENGO</option>
<option value="MABWETUBA" >MABWETUBA</option>
<option value="MALALA" >MALALA</option>
<option value="MUNYOMENZYI" >MUNYOMENZYI</option>
<option value="MUSAYA" >MUSAYA</option>
<option value="NAMALUNDU" >NAMALUNDU</option>
<option value="NANSENGA" >NANSENGA</option>
<option value="NZINGU" >NZINGU</option>
<option value="TURNPIKE" >TURNPIKE</option>
<option value="UPPER KALEYA" >UPPER KALEYA</option>
</select>

<select id="form_pulldown" ref={ward106} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHIRUNDU")} >
<option value="" >Select Ward</option>
<option value="CHIRUNDU" >CHIRUNDU</option>
<option value="CHIRUNDU WEST" >CHIRUNDU WEST</option>
<option value="IBBWEMUNYAMA" >IBBWEMUNYAMA</option>
<option value="KANYANGA" >KANYANGA</option>
<option value="KAPULULIRA" >KAPULULIRA</option>
<option value="LUSITU" >LUSITU</option>
<option value="MUSAYA" >MUSAYA</option>
<option value="MUSHUNGU" >MUSHUNGU</option>
<option value="NG'OMBE ILEDE" >NG'OMBE ILEDE</option>
<option value="NJAME" >NJAME</option>
<option value="NKANDABWE" >NKANDABWE</option>
<option value="SIKOONGO" >SIKOONGO</option>
</select>

<select id="form_pulldown" ref={ward107} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("CHOMA CENTRAL")} >
<option value="" >Select Ward</option>
<option value="BATOKA" >BATOKA</option>
<option value="KULUNDANA" >KULUNDANA</option>
<option value="MASUKU" >MASUKU</option>
<option value="MOOMBA" >MOOMBA</option>
<option value="MUBULA" >MUBULA</option>
<option value="MUTANDALIKE" >MUTANDALIKE</option>
<option value="NAKEEMPA" >NAKEEMPA</option>
<option value="NAMUSWA" >NAMUSWA</option>
<option value="SIAMAMBO" >SIAMAMBO</option>
<option value="SIASIKABOLE" >SIASIKABOLE</option>
<option value="SIKALONGO" >SIKALONGO</option>
<option value="SIKALUNDU" >SIKALUNDU</option>
<option value="SIMACHECHE" >SIMACHECHE</option>
<option value="SIMAMVWA" >SIMAMVWA</option>
<option value="SINGANI" >SINGANI</option>
<option value="STATELAND" >STATELAND</option>
</select>

<select id="form_pulldown" ref={ward108} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MBABALA")} >
<option value="" >Select Ward</option>
<option value="CHILALANTAMBO" >CHILALANTAMBO</option>
<option value="KABANZE-MAYOBO" >KABANZE-MAYOBO</option>
<option value="KABIMBA" >KABIMBA</option>
<option value="KALUNDU" >KALUNDU</option>
<option value="MACHA" >MACHA</option>
<option value="MANG 'UNZA" >MANG 'UNZA</option>
<option value="MAPANZA" >MAPANZA</option>
<option value="MBABALA" >MBABALA</option>
<option value="MUTANGA" >MUTANGA</option>
<option value="NCHEMBE" >NCHEMBE</option>
<option value="NGONGA" >NGONGA</option>
<option value="SIMAUBI" >SIMAUBI</option>
</select>

<select id="form_pulldown" ref={ward109} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("GWEMBE")} >
<option value="" >Select Ward</option>
<option value="BBONDO" >BBONDO</option>
<option value="CHAAMWE" >CHAAMWE</option>
<option value="CHIBUWE" >CHIBUWE</option>
<option value="CHISANGA" >CHISANGA</option>
<option value="FUMBO" >FUMBO</option>
<option value="JONGOLA" >JONGOLA</option>
<option value="JUMBO SOMPANI" >JUMBO SOMPANI</option>
<option value="KKOLE" >KKOLE</option>
<option value="KKOMA" >KKOMA</option>
<option value="KKOTA KKOTA" >KKOTA KKOTA</option>
<option value="LUKONDE" >LUKONDE</option>
<option value="LUUMBO" >LUUMBO</option>
<option value="MAKUYU" >MAKUYU</option>
<option value="SIAMPANDE" >SIAMPANDE</option>
<option value="SINAFALA" >SINAFALA</option>
<option value="SYAMBABALA" >SYAMBABALA</option>
</select>

<select id="form_pulldown" ref={ward110} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("ITEZHI TEZHI")} >
<option value="" >Select Ward</option>
<option value="BABIZHI" >BABIZHI</option>
<option value="BANAMWAZE" >BANAMWAZE</option>
<option value="BASANGA" >BASANGA</option>
<option value="ITEZHI-TEZHI" >ITEZHI-TEZHI</option>
<option value="ITUMBI" >ITUMBI</option>
<option value="KAANZWA" >KAANZWA</option>
<option value="KABULUNGWE" >KABULUNGWE</option>
<option value="LUBANDA" >LUBANDA</option>
<option value="LUCHENA" >LUCHENA</option>
<option value="LUUBWE" >LUUBWE</option>
<option value="MAKUNKU" >MAKUNKU</option>
<option value="MASEMU" >MASEMU</option>
<option value="MBILA" >MBILA</option>
<option value="NYAMBO" >NYAMBO</option>
<option value="SHAMBALA" >SHAMBALA</option>
</select>

<select id="form_pulldown" ref={ward111} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("DUNDUMWEZI")} >
<option value="" >Select Ward</option>
<option value="BBILILI" >BBILILI</option>
<option value="CHAMUKA" >CHAMUKA</option>
<option value="CHIKANTA" >CHIKANTA</option>
<option value="KASUKWE" >KASUKWE</option>
<option value="KATANDA" >KATANDA</option>
<option value="MIKATA" >MIKATA</option>
<option value="NALUJA" >NALUJA</option>
<option value="OMBA" >OMBA</option>
</select>

<select id="form_pulldown" ref={ward112} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KALOMO CENTRAL")} >
<option value="" >Select Ward</option>
<option value="CHAWILA" >CHAWILA</option>
<option value="CHIFUSA" >CHIFUSA</option>
<option value="CHILESHA" >CHILESHA</option>
<option value="CHOONGA" >CHOONGA</option>
<option value="KALONDA" >KALONDA</option>
<option value="MAYOBA" >MAYOBA</option>
<option value="MWAATA" >MWAATA</option>
<option value="NACHIKUNGU" >NACHIKUNGU</option>
<option value="NAMWIANGA" >NAMWIANGA</option>
<option value="SIACHITEMA" >SIACHITEMA</option>
<option value="SIMAYAKWE" >SIMAYAKWE</option>
<option value="SIPATUNYANA" >SIPATUNYANA</option>
</select>

<select id="form_pulldown" ref={ward113} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KATOMBOLA")} >
<option value="" >Select Ward</option>
<option value="BOMBWE" >BOMBWE</option>
<option value="CHOOMA" >CHOOMA</option>
<option value="KANCHELE" >KANCHELE</option>
<option value="KATAPAZI" >KATAPAZI</option>
<option value="KAUWE" >KAUWE</option>
<option value="KAZUNGULA CENTRAL" >KAZUNGULA CENTRAL</option>
<option value="MANDIA" >MANDIA</option>
<option value="MOOMBA" >MOOMBA</option>
<option value="MUKUNI" >MUKUNI</option>
<option value="MUSOKOTWANE" >MUSOKOTWANE</option>
<option value="NGUBA" >NGUBA</option>
<option value="NGWEZI" >NGWEZI</option>
<option value="NYAWA" >NYAWA</option>
<option value="SEKUTE" >SEKUTE</option>
<option value="SIKAUNZWE" >SIKAUNZWE</option>
<option value="SIMANGO" >SIMANGO</option>
</select>

<select id="form_pulldown" ref={ward114} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LIVINGSTONE")} >
<option value="" >Select Ward</option>
<option value="AKAPELWA" >AKAPELWA</option>
<option value="DAMBWA CENTRAL" >DAMBWA CENTRAL</option>
<option value="DR.MUBITANA" >DR.MUBITANA</option>
<option value="FREEDOM" >FREEDOM</option>
<option value="KABILA" >KABILA</option>
<option value="KARIBA" >KARIBA</option>
<option value="KASIYA" >KASIYA</option>
<option value="LIBUYU" >LIBUYU</option>
<option value="LIZUMA" >LIZUMA</option>
<option value="MARAMBA" >MARAMBA</option>
<option value="MULUNGUSHI" >MULUNGUSHI</option>
<option value="MUSI_0A_TUNYA" >MUSI_0A_TUNYA</option>
<option value="MWALIBONENA" >MWALIBONENA</option>
<option value="NAKATINDI" >NAKATINDI</option>
<option value="NAMATAMA" >NAMATAMA</option>
<option value="NANSANZU" >NANSANZU</option>
<option value="SHUNGU" >SHUNGU</option>
<option value="SIMATOBOLO" >SIMATOBOLO</option>
<option value="SIMONGA" >SIMONGA</option>
<option value="ZAMBEZI" >ZAMBEZI</option>
</select>

<select id="form_pulldown" ref={ward115} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MAGOYE")} >
<option value="" >Select Ward</option>
<option value="CHIVUNA" >CHIVUNA</option>
<option value="ITEBE" >ITEBE</option>
<option value="KALAMA" >KALAMA</option>
<option value="MBAYA" >MBAYA</option>
<option value="MUNENGA" >MUNENGA</option>
<option value="MUNJILE" >MUNJILE</option>
<option value="MUSUMA" >MUSUMA</option>
<option value="MWANACHINGWALA" >MWANACHINGWALA</option>
<option value="NACHIPOOMA" >NACHIPOOMA</option>
<option value="NGWEZI" >NGWEZI</option>
<option value="NKONKOLA" >NKONKOLA</option>
</select>

<select id="form_pulldown" ref={ward116} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MAZABUKA CENTRAL")} >
<option value="" >Select Ward</option>
<option value="BENNIE MWIINGA" >BENNIE MWIINGA</option>
<option value="CHIZOBO" >CHIZOBO</option>
<option value="KAONGA" >KAONGA</option>
<option value="LUBOMBO" >LUBOMBO</option>
<option value="MAZABUKA CENTRAL" >MAZABUKA CENTRAL</option>
<option value="MUGOTO" >MUGOTO</option>
<option value="NAKAMBALA" >NAKAMBALA</option>
<option value="NEGA NEGA" >NEGA NEGA</option>
<option value="SIYOOWI" >SIYOOWI</option>
</select>

<select id="form_pulldown" ref={ward117} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("BWEENGWA")} >
<option value="" >Select Ward</option>
<option value="BWEENGWA" >BWEENGWA</option>
<option value="CHOONGO EAST" >CHOONGO EAST</option>
<option value="CHOONGO WEST" >CHOONGO WEST</option>
<option value="HAMANGABA" >HAMANGABA</option>
<option value="HAMUSONDE" >HAMUSONDE</option>
<option value="KAILA" >KAILA</option>
<option value="KEEMBA" >KEEMBA</option>
<option value="MALUNDU" >MALUNDU</option>
</select>

<select id="form_pulldown" ref={ward118} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MONZE CENTRAL")} >
<option value="" >Select Ward</option>
<option value="BBOMBO" >BBOMBO</option>
<option value="CHIPEMBELE" >CHIPEMBELE</option>
<option value="CHISEKESE" >CHISEKESE</option>
<option value="HAMAMVWA" >HAMAMVWA</option>
<option value="HATONTOLA" >HATONTOLA</option>
<option value="HUFWA-HAMAPANDE" >HUFWA-HAMAPANDE</option>
<option value="KATIMBA" >KATIMBA</option>
<option value="MANUNGU" >MANUNGU</option>
<option value="MAYABA" >MAYABA</option>
<option value="MONZE URBAN" >MONZE URBAN</option>
<option value="SINGONYA" >SINGONYA</option>
<option value="UFWENUKA" >UFWENUKA</option>
</select>

<select id="form_pulldown" ref={ward119} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MOOMBA")} >
<option value="" >Select Ward</option>
<option value="CHONA" >CHONA</option>
<option value="MOOMBA" >MOOMBA</option>
<option value="MWANZA CENTRAL" >MWANZA CENTRAL</option>
<option value="MWANZA EAST" >MWANZA EAST</option>
<option value="MWANZA WEST" >MWANZA WEST</option>
</select>

<select id="form_pulldown" ref={ward120} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NAMWALA")} >
<option value="" >Select Ward</option>
<option value="BAAMBWE" >BAAMBWE</option>
<option value="CHITONGO" >CHITONGO</option>
<option value="ICHILA" >ICHILA</option>
<option value="ITAPA" >ITAPA</option>
<option value="KABULAMWANDA" >KABULAMWANDA</option>
<option value="KANTENGWA" >KANTENGWA</option>
<option value="MAALA" >MAALA</option>
<option value="MANDONDO" >MANDONDO</option>
<option value="MBEZA" >MBEZA</option>
<option value="MOOBOLA" >MOOBOLA</option>
<option value="NAKAMBOMA" >NAKAMBOMA</option>
<option value="NAMAKUBE" >NAMAKUBE</option>
<option value="NAMUSONDE" >NAMUSONDE</option>
<option value="NAMWALA CENTRAL" >NAMWALA CENTRAL</option>
<option value="NDEMA" >NDEMA</option>
<option value="NGABO" >NGABO</option>
</select>

<select id="form_pulldown" ref={ward121} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("PEMBA")} >
<option value="" >Select Ward</option>
<option value="DEMU" >DEMU</option>
<option value="DOBO" >DOBO</option>
<option value="HABUNKULULU" >HABUNKULULU</option>
<option value="HAMAUNDU" >HAMAUNDU</option>
<option value="KASIKILI" >KASIKILI</option>
<option value="KASIYA" >KASIYA</option>
<option value="KAUBA" >KAUBA</option>
<option value="MAAMBO" >MAAMBO</option>
<option value="MUZOKA" >MUZOKA</option>
<option value="NACHIBANGA" >NACHIBANGA</option>
<option value="PEMBA" >PEMBA</option>
<option value="YOTAM MULEYA" >YOTAM MULEYA</option>
</select>

<select id="form_pulldown" ref={ward122} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SIAVONGA")} >
<option value="" >Select Ward</option>
<option value="KARIBA" >KARIBA</option>
<option value="LUSANGAZI" >LUSANGAZI</option>
<option value="MANCHAMVWA INLAND" >MANCHAMVWA INLAND</option>
<option value="MANCHAMVWA LAKE SHORE" >MANCHAMVWA LAKE SHORE</option>
<option value="MULIMYA" >MULIMYA</option>
<option value="MUNYAMA" >MUNYAMA</option>
<option value="MUTUBA" >MUTUBA</option>
<option value="NABUTEEZI" >NABUTEEZI</option>
<option value="NAMUZUNGA" >NAMUZUNGA</option>
<option value="NANYANGA" >NANYANGA</option>
<option value="SIMAMBA" >SIMAMBA</option>
<option value="SINADAMBWE" >SINADAMBWE</option>
</select>

<select id="form_pulldown" ref={ward123} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SINAZONGWE")} >
<option value="" >Select Ward</option>
<option value="CHIYABI" >CHIYABI</option>
<option value="MAAMBA" >MAAMBA</option>
<option value="MABINGA" >MABINGA</option>
<option value="MALIMA" >MALIMA</option>
<option value="MUCHEKWA" >MUCHEKWA</option>
<option value="MUUKA" >MUUKA</option>
<option value="MWEEMBA" >MWEEMBA</option>
<option value="MWEENDA" >MWEENDA</option>
<option value="MWEEZYA" >MWEEZYA</option>
<option value="NAMAZAMBWE" >NAMAZAMBWE</option>
<option value="NANGOMBE" >NANGOMBE</option>
<option value="NKANDABBWE" >NKANDABBWE</option>
<option value="SIAMEJA" >SIAMEJA</option>
<option value="SINAZONGWE" >SINAZONGWE</option>
<option value="SINENGE" >SINENGE</option>
<option value="TEKELO" >TEKELO</option>
</select>

<select id="form_pulldown" ref={ward124} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MAPATIZYA")} >
<option value="" >Select Ward</option>
<option value="CHALIMONGELA" >CHALIMONGELA</option>
<option value="CHIDI" >CHIDI</option>
<option value="CHUUNDWE" >CHUUNDWE</option>
<option value="KANYANGA" >KANYANGA</option>
<option value="LUYABA" >LUYABA</option>
<option value="MAFUMBA" >MAFUMBA</option>
<option value="MANGONDA" >MANGONDA</option>
<option value="MBWIKO" >MBWIKO</option>
<option value="MULAMFU" >MULAMFU</option>
<option value="SIAMAFUMBA" >SIAMAFUMBA</option>
<option value="SIMWATACHELA" >SIMWATACHELA</option>
</select>

<select id="form_pulldown" ref={ward125} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KALABO CENTRAL")} >
<option value="" >Select Ward</option>
<option value="BULEYA" >BULEYA</option>
<option value="CHILELE" >CHILELE</option>
<option value="KANDAMBO" >KANDAMBO</option>
<option value="LIUMBA" >LIUMBA</option>
<option value="LUANGINGA" >LUANGINGA</option>
<option value="LUKONA" >LUKONA</option>
<option value="LUTWI" >LUTWI</option>
<option value="MAPUNGU" >MAPUNGU</option>
<option value="MITWI" >MITWI</option>
<option value="MUCHATANGA" >MUCHATANGA</option>
<option value="NAMULILO" >NAMULILO</option>
<option value="NDOKA" >NDOKA</option>
<option value="NG'UMA" >NG'UMA</option>
<option value="NG'UNYAMA" >NG'UNYAMA</option>
<option value="YUKA" >YUKA</option>
</select>

<select id="form_pulldown" ref={ward126} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LIUWA")} >
<option value="" >Select Ward</option>
<option value="KUULI" >KUULI</option>
<option value="LIBONDA" >LIBONDA</option>
<option value="LIKULUNDUNDU" >LIKULUNDUNDU</option>
<option value="LUOLA" >LUOLA</option>
<option value="MISHULUNDU" >MISHULUNDU</option>
<option value="SALUNDA" >SALUNDA</option>
<option value="SILUWE" >SILUWE</option>
<option value="SISHEKANU" >SISHEKANU</option>
<option value="UPANGOMA" >UPANGOMA</option>
</select>

<select id="form_pulldown" ref={ward127} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("KAOMA CENTRAL")} >
<option value="" >Select Ward</option>
<option value="CHILOMBO" >CHILOMBO</option>
<option value="KALUMWANGE" >KALUMWANGE</option>
<option value="KASHAMU" >KASHAMU</option>
<option value="LONGE" >LONGE</option>
<option value="LUNYATI" >LUNYATI</option>
<option value="MULAMATILA" >MULAMATILA</option>
<option value="NALIELE" >NALIELE</option>
<option value="NAMALOBA" >NAMALOBA</option>
<option value="SHITWA" >SHITWA</option>
</select>

<select id="form_pulldown" ref={ward128} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MANGANGO")} >
<option value="" >Select Ward</option>
<option value="KAPILI" >KAPILI</option>
<option value="LUAMBUWA" >LUAMBUWA</option>
<option value="LUKUTE" >LUKUTE</option>
<option value="MANGANGO" >MANGANGO</option>
<option value="MUSHWALA" >MUSHWALA</option>
<option value="NALULEMBWE" >NALULEMBWE</option>
<option value="NAMAFULO" >NAMAFULO</option>
<option value="SHIKOMBWE" >SHIKOMBWE</option>
<option value="WINDA" >WINDA</option>
</select>

<select id="form_pulldown" ref={ward129} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUENA")} >
<option value="" >Select Ward</option>
<option value="IKWICHI" >IKWICHI</option>
<option value="ITUKU" >ITUKU</option>
<option value="LIMULUNGA EAST" >LIMULUNGA EAST</option>
<option value="LIMULUNGA WEST" >LIMULUNGA WEST</option>
<option value="MABILI" >MABILI</option>
<option value="MAKUKU" >MAKUKU</option>
<option value="MIULWE" >MIULWE</option>
<option value="NAMBOMA" >NAMBOMA</option>
<option value="NANGULA" >NANGULA</option>
<option value="NDANDA" >NDANDA</option>
<option value="SIMAA" >SIMAA</option>
<option value="SITOYA" >SITOYA</option>
<option value="USHAA" >USHAA</option>
</select>

<select id="form_pulldown" ref={ward130} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUAMPA")} >
<option value="" >Select Ward</option>
<option value="INKUNIKILA" >INKUNIKILA</option>
<option value="KAHUMBU" >KAHUMBU</option>
<option value="LUAMPA" >LUAMPA</option>
<option value="LUBUBA" >LUBUBA</option>
<option value="LUI" >LUI</option>
<option value="MBANYUTU" >MBANYUTU</option>
<option value="MULWA" >MULWA</option>
<option value="MWANAWASA" >MWANAWASA</option>
<option value="NAKAYEMBE" >NAKAYEMBE</option>
<option value="NAMANDO" >NAMANDO</option>
<option value="NKENGA" >NKENGA</option>
<option value="NYA MBI" >NYA MBI</option>
</select>

<select id="form_pulldown" ref={ward131} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("LUKULU EAST")} >
<option value="" >Select Ward</option>
<option value="DONGWE" >DONGWE</option>
<option value="KALUWAWA" >KALUWAWA</option>
<option value="KAMILENDE" >KAMILENDE</option>
<option value="KANG'OTI" >KANG'OTI</option>
<option value="KASHAMBA" >KASHAMBA</option>
<option value="KAWAYA" >KAWAYA</option>
<option value="LIKAPAI" >LIKAPAI</option>
<option value="LUANCHUMA" >LUANCHUMA</option>
<option value="LUKAU" >LUKAU</option>
<option value="LYAMBAI" >LYAMBAI</option>
<option value="MBANGA" >MBANGA</option>
<option value="MWANDI" >MWANDI</option>
<option value="MWITO" >MWITO</option>
<option value="NAMAYULA" >NAMAYULA</option>
<option value="NGIMBU" >NGIMBU</option>
<option value="SHIZIZE" >SHIZIZE</option>
<option value="SIMAKUMBA" >SIMAKUMBA</option>
</select>

<select id="form_pulldown" ref={ward132} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MITETE")} >
<option value="" >Select Ward</option>
<option value="CHINONWE" >CHINONWE</option>
<option value="KAKULUNDA" >KAKULUNDA</option>
<option value="KAKWACHA" >KAKWACHA</option>
<option value="KASHIZHI" >KASHIZHI</option>
<option value="LUNGWEVUNGU" >LUNGWEVUNGU</option>
<option value="LUPUI" >LUPUI</option>
<option value="LUTEMBWE" >LUTEMBWE</option>
<option value="LWAMBIMBA" >LWAMBIMBA</option>
<option value="MATABA" >MATABA</option>
<option value="MITETE" >MITETE</option>
<option value="MUMBUMBU" >MUMBUMBU</option>
<option value="MUYUNDOTI" >MUYUNDOTI</option>
<option value="NYAALA" >NYAALA</option>
</select>

<select id="form_pulldown" ref={ward133} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MONGU CENTRAL")} >
<option value="" >Select Ward</option>
<option value="ILUTE" >ILUTE</option>
<option value="IMWIKO" >IMWIKO</option>
<option value="KAANDE" >KAANDE</option>
<option value="KAMA" >KAMA</option>
<option value="KAMBULE" >KAMBULE</option>
<option value="KANYONYO" >KANYONYO</option>
<option value="KATONGO" >KATONGO</option>
<option value="LEALUI LOWER" >LEALUI LOWER</option>
<option value="LEALUI UPPER" >LEALUI UPPER</option>
<option value="LEWANIKA" >LEWANIKA</option>
<option value="LUMBO" >LUMBO</option>
<option value="MABUMBU" >MABUMBU</option>
<option value="MULAMBWA" >MULAMBWA</option>
<option value="NAMASHO" >NAMASHO</option>
<option value="NAMUSHAKENDE" >NAMUSHAKENDE</option>
<option value="YETA" >YETA</option>
</select>

<select id="form_pulldown" ref={ward134} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NALIKWANDA")} >
<option value="" >Select Ward</option>
<option value="CHIBOLYO" >IMALYO</option>
<option value="CHIBOLYO" >LITAWA</option>
<option value="CHIBOLYO" >LOOMA</option>
<option value="CHIBOLYO" >LUKALANYA</option>
<option value="CHIBOLYO" >MBEKISE</option>
<option value="CHIBOLYO" >MUTONDO</option>
<option value="CHIBOLYO" >NAKANYAA</option>
<option value="CHIBOLYO" >NAKATO</option>
<option value="CHIBOLYO" >NALWEI</option>
<option value="CHIBOLYO" >NAMENGO</option>
<option value="CHIBOLYO" >SIYOWE</option>
</select>

<select id="form_pulldown" ref={ward135} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MULOBEZI")} >
<option value="" >Select Ward</option>
<option value="KABANGA" >KABANGA</option>
<option value="KAMANGA" >KAMANGA</option>
<option value="KASOMPA" >KASOMPA</option>
<option value="LUAMULOBA" >LUAMULOBA</option>
<option value="MACHILE" >MACHILE</option>
<option value="MULOBEZI" >MULOBEZI</option>
<option value="NAWINDA" >NAWINDA</option>
<option value="SALUMBWE" >SALUMBWE</option>
<option value="SICHILI" >SICHILI</option>
</select>

<select id="form_pulldown" ref={ward136} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("MWANDI")} >
<option value="" >Select Ward</option>
<option value="ADONSI" >ADONSI</option>
<option value="CHISU" >CHISU</option>
<option value="KALUNDU" >KALUNDU</option>
<option value="LOANJA" >LOANJA</option>
<option value="LUAZAMBA" >LUAZAMBA</option>
<option value="LUTABA" >LUTABA</option>
<option value="MABUMBU" >MABUMBU</option>
<option value="MAGUMWI" >MAGUMWI</option>
<option value="MUSHUKULA" >MUSHUKULA</option>
<option value="MWANDI" >MWANDI</option>
<option value="SANKOLONGA" >SANKOLONGA</option>
<option value="SIMUNGOMA" >SIMUNGOMA</option>
</select>

<select id="form_pulldown" ref={ward137} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NALOLO")} >
<option value="" >Select Ward</option>
<option value="KAMBAI" >KAMBAI</option>
<option value="KATABA" >KATABA</option>
<option value="LIKULWE" >LIKULWE</option>
<option value="LUBOSI" >LUBOSI</option>
<option value="LYAMAKUMBA" >LYAMAKUMBA</option>
<option value="MAKOKA" >MAKOKA</option>
<option value="MUKUKUTU" >MUKUKUTU</option>
<option value="MUOYO" >MUOYO</option>
<option value="NANJUCHA" >NANJUCHA</option>
<option value="SHEKELA" >SHEKELA</option>
<option value="SILOWANA" >SILOWANA</option>
<option value="UKOLO" >UKOLO</option>
</select>

<select id="form_pulldown" ref={ward138} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("NKEYEMA")} >
<option value="" >Select Ward</option>
<option value="BULOTO" >BULOTO</option>
<option value="LITOYA" >LITOYA</option>
<option value="LOMBELOMBE" >LOMBELOMBE</option>
<option value="MUNKUYE" >MUNKUYE</option>
<option value="NAMILANGI" >NAMILANGI</option>
<option value="NKEYEMA" >NKEYEMA</option>
<option value="SHIMANO" >SHIMANO</option>
<option value="SHISHAMBA" >SHISHAMBA</option>
</select>

<select id="form_pulldown" ref={ward139} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SENANGA")} >
<option value="" >Select Ward</option>
<option value="IMATANDA" >IMATANDA</option>
<option value="IMATONGO" >IMATONGO</option>
<option value="LIANGATI" >LIANGATI</option>
<option value="LIPUWE" >LIPUWE</option>
<option value="LUMBE" >LUMBE</option>
<option value="LUMBE NANYEZI" >LUMBE NANYEZI</option>
<option value="MATAA" >MATAA</option>
<option value="MUWESWA" >MUWESWA</option>
<option value="MWANAMBUYU" >MWANAMBUYU</option>
<option value="NALUYWA" >NALUYWA</option>
<option value="NAMUKOKOBA" >NAMUKOKOBA</option>
<option value="SIBUKALI" >SIBUKALI</option>
<option value="SILWIZI" >SILWIZI</option>
<option value="WANYAU" >WANYAU</option>
<option value="IMUSHO" >IMUSHO</option>
<option value="KALOBOLELWA" >KALOBOLELWA</option>
<option value="KATIMA" >KATIMA</option>
<option value="LUAMPUNGU" >LUAMPUNGU</option>
<option value="LUSU" >LUSU</option>
<option value="MAONDO" >MAONDO</option>
<option value="MULIMAMBANGO" >MULIMAMBANGO</option>
<option value="NAKATINDI" >NAKATINDI</option>
<option value="NANGOMBE" >NANGOMBE</option>
<option value="SILUMBU" >SILUMBU</option>
</select>

<select id="form_pulldown" ref={ward140} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SINJEMBELA")} >
<option value="" >Select Ward</option>
<option value="BESHE" >BESHE</option>
<option value="KAUNGA MASHI" >KAUNGA MASHI</option>
<option value="KEYANA" >KEYANA</option>
<option value="LILONDO" >LILONDO</option>
<option value="MAMBOLOMOKA" >MAMBOLOMOKA</option>
<option value="MULANGU" >MULANGU</option>
<option value="MULONGA" >MULONGA</option>
<option value="NALITENGEYA" >NALITENGEYA</option>
<option value="NAMONO" >NAMONO</option>
<option value="SIMU" >SIMU</option>
<option value="SIPUMA" >SIPUMA</option>
<option value="STATE RANCH" >STATE RANCH</option>
</select>

<select id="form_pulldown" ref={ward141} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SIKONGO")} >
<option value="" >Select Ward</option>
<option value="LICHA" >LICHA</option>
<option value="LIUMENA" >LIUMENA</option>
<option value="LUBUTA" >LUBUTA</option>
<option value="LUETI" >LUETI</option>
<option value="LUMBAMBA" >LUMBAMBA</option>
<option value="LWAMBI" >LWAMBI</option>
<option value="MAALA" >MAALA</option>
<option value="MALAMO" >MALAMO</option>
<option value="MUTALA" >MUTALA</option>
<option value="MWENYI" >MWENYI</option>
<option value="NATALUI" >NATALUI</option>
<option value="NENGU" >NENGU</option>
<option value="NG'UMBELE" >NG'UMBELE</option>
<option value="TUUWA" >TUUWA</option>
</select>

<select id="form_pulldown" ref={ward142} onChange={e=> {setw(e.currentTarget.value);i.wa(e.currentTarget.value)}} style={wset("SIOMA")} >
<option value="" >Select Ward</option>
<option value="KALONGOLA" >KALONGOLA</option>
<option value="LIPANENO" >LIPANENO</option>
<option value="LIWANDAMO" >LIWANDAMO</option>
<option value="MBETA" >MBETA</option>
<option value="MBUME" >MBUME</option>
<option value="MULAMBA" >MULAMBA</option>
<option value="MUTOMENA" >MUTOMENA</option>
<option value="NALWASHI" >NALWASHI</option>
<option value="NANGWESHI" >NANGWESHI</option>
<option value="SIKABENGA" >SIKABENGA</option>
<option value="SIOMA" >SIOMA</option>
<option value="WATEMBO" >WATEMBO</option>
</select>

</div>

    </div>
  )
}
