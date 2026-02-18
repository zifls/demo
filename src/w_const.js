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
<select id="form_pulldown" ref={i.ref_C}  onChange={e=> {sWard(e.currentTarget.value);i.con(e.currentTarget.value)}}  >
<option value="" >Select Constituency</option>
<option value="KATUBA" >KATUBA</option>
<option value="CHISAMBA" >CHISAMBA</option>
<option value="CHITAMBO" >CHITAMBO</option>
<option value="BWACHA" >BWACHA</option>
<option value="KABWE CENTRAL" >KABWE CENTRAL</option>
<option value="KAPIRI MPOSHI" >KAPIRI MPOSHI</option>
<option value="MKUSHI SOUTH" >MKUSHI SOUTH</option>
<option value="MKUSHI NORTH" >MKUSHI NORTH</option>
<option value="MUMBWA" >MUMBWA</option>
<option value="LUFUBU" >LUFUBU</option>
<option value="MUCHINGA" >MUCHINGA</option>
<option value="SERENJE" >SERENJE</option>
<option value="MWEMBEZHI" >MWEMBEZHI</option>
<option value="CHILILABOMBWE" >CHILILABOMBWE</option>
<option value="CHINGOLA" >CHINGOLA</option>
<option value="NCHANGA" >NCHANGA</option>
<option value="CENTRAL" >KALULUSHI</option>
<option value="CHIMWEMWE" >CHIMWEMWE</option>
<option value="KAMFINSA" >KAMFINSA</option>
<option value="KWACHA" >KWACHA</option>
<option value="NKANA" >NKANA</option>
<option value="WUSAKILE" >WUSAKILE</option>
<option value="LUANSHYA" >LUANSHYA</option>
<option value="ROAN" >ROAN</option>
<option value="LUFWANYAMA" >LUFWANYAMA</option>
<option value="KAFULAFUTA" >KAFULAFUTA</option>
<option value="MASAITI" >MASAITI</option>
<option value="MPONGWE CENTRA" >MPONGWE CENTRAL</option>
<option value="KANKOYO" >KANKOYO</option>
<option value="KANTANSHI" >KANTANSHI</option>
<option value="MUFULIRA" >MUFULIRA</option>
<option value="BWANA MKUBWA" >BWANA MKUBWA</option>
<option value="CHIFUBU" >CHIFUBU</option>
<option value="KABUSHI" >KABUSHI</option>
<option value="NDOLA CENTRAL" >NDOLA CENTRAL</option>
<option value="CHADIZA" >CHADIZA</option>
<option value="CHAMA NORTH" >CHAMA NORTH</option>
<option value="CHAMA SOUTH" >CHAMA SOUTH</option>
<option value="CHASEFU" >CHASEFU</option>
<option value="CHIPANGALI" >CHIPANGALI</option>
<option value="CHIPATA CENTRAL" >CHIPATA CENTRAL</option>
<option value="LUANGENI" >LUANGENI</option>
<option value="CENTRAL" >KASENENGWA</option>
<option value="MILANZI" >MILANZI</option>
<option value="MKAIKA" >MKAIKA</option>
<option value="LUMEZI" >LUMEZI</option>
<option value="LUNDAZI" >LUNDAZI</option>
<option value="MSANZALA" >MSANZALA</option>
<option value="MALAMBO" >MALAMBO</option>
<option value="NGABWE" >NGABWE</option>
<option value="NYIMBA" >NYIMBA</option>
<option value="KAUMBWE" >KAUMBWE</option>
<option value="PETAUKE" >PETAUKE</option>
<option value="KAPOCHE" >KAPOCHE</option>
<option value="SINDA" >SINDA</option>
<option value="NGABWE" >NGABWE</option>
<option value="CHEMBE" >CHEMBE</option>
<option value="CHIFUNABULI" >CHIFUNABULI</option>
<option value="CHIPILI" >CHIPILI</option>
<option value="KAWAMBWA" >KAWAMBWA</option>
<option value="PAMBASHE" >PAMBASHE</option>
<option value="LUAPULA" >LUAPULA</option>
<option value="BAHATI" >BAHATI</option>
<option value="MANSA CENTRAL" >MANSA CENTRAL</option>
<option value="MILENGE" >MILENGE</option>
<option value="MWANSABOMBWE" >MWANSABOMBWE</option>
<option value="CENTRAL" >MAMBILIMA</option>
<option value="CENTRAL" >MWENSE</option>
<option value="NCHELENGE" >NCHELENGE</option>
<option value="BANGWEULU" >BANGWEULU</option>
<option value="CHILANGA" >CHILANGA</option>
<option value="CHONGWE" >CHONGWE</option>
<option value="KAFUE" >KAFUE</option>
<option value="FEIRA" >FEIRA</option>
<option value="CHAWAMA" >CHAWAMA</option>
<option value="KANYAMA" >KANYAMA</option>
<option value="LUSAKA CENTRAL" >LUSAKA CENTRAL</option>
<option value="MANDEVU" >MANDEVU</option>
<option value="MATERO" >MATERO</option>
<option value="RUFUNSA" >RUFUNSA</option>
<option value="CHINSALI" >CHINSALI</option>
<option value="ISOKA" >ISOKA</option>
<option value="KANCHIBIYA" >KANCHIBIYA</option>
<option value="MFUWE" >MFUWE</option>
<option value="MAFINGA" >MAFINGA</option>
<option value="MPIKA" >MPIKA</option>
<option value="SHIWANG'ANDU" >SHIWANG'ANDU</option>
<option value="CHILUBI" >CHILUBI</option>
<option value="KAPUTA" >KAPUTA</option>
<option value="KASAMA CENTRAL" >KASAMA CENTRAL</option>
<option value="LUKASHYA" >LUKASHYA</option>
<option value="LUNTE" >LUNTE</option>
<option value="LUPOSOSHI" >LUPOSOSHI</option>
<option value="MBALA" >MBALA</option>
<option value="MPOROKOSO" >MPOROKOSO</option>
<option value="MPULUNGU" >MPULUNGU</option>
<option value="MALOLE" >MALOLE</option>
<option value="CHIMBAMILONGA" >CHIMBAMILONGA</option>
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
<option value="SOLWEZI CENTRAL" >SOLWEZI CENTRAL</option>
<option value="ZAMBEZI EAST" >ZAMBEZI EAST</option>
<option value="CHIKANKATA" >CHIKANKATA</option>
<option value="CHIRUNDU" >CHIRUNDU</option>
<option value="CHOMA CENTRAL" >CHOMA CENTRAL</option>
<option value="CHOMA CENTRAL" >MBABALA</option>
<option value="GWEMBE" >GWEMBE</option>
<option value="ITEZHI TEZHI" >ITEZHI TEZHI</option>
<option value="DUNDUMWEZI" >DUNDUMWEZI</option>
<option value="DUNDUMWEZI" >KALOMO CENTRAL</option>
<option value="KATOMBOLA" >KATOMBOLA</option>
<option value="LIVINGSTONE" >LIVINGSTONE</option>
<option value="MAGOYE" >MAGOYE</option>
<option value="MAZABUKA CENTRAL" >MAZABUKA CENTRAL</option>
<option value="BWEENGWA" >BWEENGWA</option>
<option value="MONZE CENTRAL" >MONZE CENTRAL</option>
<option value="MOOMBA" >MOOMBA</option>
<option value="PEMBA" >PEMBA</option>
<option value="SIAVONGA" >SIAVONGA</option>
<option value="SINAZONGWE" >SINAZONGWE</option>
<option value="MAPATIZYA" >MAPATIZYA</option>
<option value="KALABO CENTRAL" >KALABO CENTRAL</option>
<option value="LIUWA" >LIUWA</option>
<option value="KAOMA CENTRAL" >KAOMA CENTRAL</option>
<option value="MANGANGO" >MANGANGO</option>
<option value="LUENA" >LUENA</option>
<option value="LUAMPA" >LUAMPA</option>
<option value="LUKULU EAST" >LUKULU EAST</option>
<option value="MONGU CENTRAL" >MONGU CENTRAL</option>
<option value="NALIKWANDA" >NALIKWANDA</option>
<option value="MULOBEZI" >MULOBEZI</option>
<option value="MWANDI" >MWANDI</option>
<option value="NALOLO" >NALOLO</option>
<option value="NKEYEMA" >NKEYEMA</option>
<option value="SENANGA" >SENANGA</option>
<option value="SESHEKE" >SESHEKE</option>
<option value="SINJEMBELA" >SINJEMBELA</option>
<option value="SIKONGO" >SIKONGO</option>
<option value="SIOMA" >SIOMA</option>
</select>




</div>

  )
}
