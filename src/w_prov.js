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
    <div style={{fontSize:"12px"}} >Select Province</div>
  <select id="form_pulldown" ref={i.ref_P} onChange={e=> {i.pro(e.currentTarget.value);sDistrict(e.currentTarget.value);sConst("");sWard("")}}>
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

    </div>
  )
}
