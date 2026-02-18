import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';

import Vaccineproduction  from './vaccineproduction.js';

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



  function clearpos(){
    sConst("");sWard("");sDistrict("");sProvince("");setw("")
  }



    function pset(i) { if(i===Province){return({display:"block"})}else{return({display:"none"})} }
    function dset(i) { if(i===District){return({display:"block"})}else{return({display:"none"})} }
    function cset(i) { if(i===Const){return({display:"block"})}else{return({display:"none"})} }
    function wset(i) { if(i===Ward){return({display:"block"})}else{return({display:"none"})} }

  return (
    <div>


<div>
<select id="form_pulldown" ref={i.ref_D} onChange={e=> {i.dist(e.currentTarget.value);sConst(e.currentTarget.value);sWard("")}} >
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
<option value="SERENJESHIBUYUNJI" >SERENJESHIBUYUNJI</option>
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
<option value="CHILANGA" >CHILANGA</option>
<option value="CHONGWE" >CHONGWE</option>
<option value="CHIRUNDU" >CHIRUNDU</option>
<option value="KAFUE" >KAFUE</option>
<option value="LUANGWA" >LUANGWA</option>
<option value="LUSAKA" >LUSAKA</option>
<option value="RUFUNSA" >RUFUNSA</option>
<option value="MAZABUKA" >MAZABUKA</option>
<option value="CHIKANKANATA" >CHIKANKANATA</option>
<option value="SHIBUYUNJI" >SHIBUYUNJI</option>
<option value="CHINSALI" >CHINSALI</option>
<option value="ISOKA" >ISOKA</option>
<option value="KANCHIBIYA" >KANCHIBIYA</option>
<option value="LAVUSHIMANDA" >LAVUSHIMANDA</option>
<option value="MAFINGA" >MAFINGA</option>
<option value="MPIKA" >MPIKA</option>
<option value="NAKONDE" >NAKONDE</option>
<option value="SHIWANG'ANDU" >SHIWANG'ANDU</option>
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



    </div>
  )
}
