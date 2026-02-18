  import React, {useState,useRef,useEffect} from 'react'
import io, { connect } from "socket.io-client";
import axios from 'axios';


import Ward  from './ward.js';
import loading from './assets/loading.svg';
import './App.css';
import Codegen from './Codegen.js';
import Camps  from './camps.js';
import note from './assets/note.svg';



const socket = io("https://zsocket.glitch.me/",
  { headers: {  "user-agent": "Custom Ws Client" }}
   )

export default function Livestockutrition(i) {
   


const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
function clk(i) {  i() }
const [Coordinate, setCoordinate] = useState("")
const clear_w = useRef("")

function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("")
}

const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)

const [dp, setdp] = useState("")

const [otherspcify, setotherspcify] = useState("")
const [vaccine, setvaccine] = useState("")

const [Camp, setCamp] = useState("")   
const [Fseed, setFseed] = useState("")
const [Rangeland, setRangeland] = useState("")
const [Fsn, setFsn] = useState("")
const [Fsn1, setFsn1] = useState("")
const [Fsn2, setFsn2] = useState("")
const [Fsn3, setFsn3] = useState("")
const [Fsn4, setFsn4] = useState("")
const [Fsn5, setFsn5] = useState("")
const [Fsn6, setFsn6] = useState("")
const [Fsn7, setFsn7] = useState("")
const [Qplanted, setQplanted] = useState("")
const [Qgiven, setQgiven] = useState("")
const [Bcategory, setBcategry] = useState("")
const [Total, setTotal] = useState("")
const [Totalp, setTotalp] = useState("")
const [Nofl, setNofl] = useState("")
const [Total1, setTotal1] = useState("")
const [Qplanted1, setQplanted1] = useState("")
const [Fseedp, setFseedp] = useState("")
const [Nosl, setNosl] = useState("")
const [Qp, setQp] = useState("")
const [Qap, setQap] = useState("")
const [Qfsh, setQfsh] = useState("")
const [thepos, setthepos] = useState(0)
const [indes, setindes] = useState(0)
const [other1, setother1] = useState("")
const [other2, setother2] = useState("")
const [other3, setother3] = useState("")
const [oter, setoter] = useState()

const [mlh1, setmlh1] = useState("")
const [fmh1, setfmh1] = useState("")
const [fyh1, setfyh1] = useState("")
const [pwd1, setpwd1] = useState("")
const [mlh2, setmlh2] = useState("")
const [fmh2, setfmh2] = useState("")
const [fyh2, setfyh2] = useState("")
const [pwd2, setpwd2] = useState("")
const [mlh3, setmlh3] = useState("")
const [fmh3, setfmh3] = useState("")
const [fyh3, setfyh3] = useState("")
const [pwd3, setpwd3] = useState("")
const [mlh4, setmlh4] = useState("")
const [fmh4, setfmh4] = useState("")
const [fyh4, setfyh4] = useState("")
const [pwd4, setpwd4] = useState("")
const [mlh5, setmlh5] = useState("")
const [fmh5, setfmh5] = useState("")
const [fyh5, setfyh5] = useState("")
const [pwd5, setpwd5] = useState("")
const [mlh6, setmlh6] = useState("")
const [fmh6, setfmh6] = useState("")
const [fyh6, setfyh6] = useState("")
const [pwd6, setpwd6] = useState("")
const [mlh7, setmlh7] = useState("")
const [fmh7, setfmh7] = useState("")
const [fyh7, setfyh7] = useState("")
const [pwd7, setpwd7] = useState("")
const [mlh8, setmlh8] = useState("")
const [fmh8, setfmh8] = useState("")
const [fyh8, setfyh8] = useState("")
const [pwd8, setpwd8] = useState("")


const [melad, setmelad] = useState("")
const [femad, setfemad] = useState("")
const [fute, setfute] = useState("")
const [pwd, setpwd] = useState("")


function _setothaer1() { if(other1 === "true"){ return({display:"block"}) }else{ return({display:"none"})} }
function _setothaer2() { if(other2 === "true"){ return({display:"block"}) }else{ return({display:"none"})} }
function _setothaer3() { if(other3 === "true"){ return({display:"block"}) }else{ return({display:"none"})} }


 const r_camp = useRef("")
 const r_mlh1 = useRef("")
 const r_fmh1 = useRef("")
 const r_fyh1 = useRef("")
 const r_pwd1 = useRef("")
 const r_mlh2 = useRef("")
 const r_fmh2 = useRef("")
 const r_fyh2 = useRef("")
 const r_pwd2 = useRef("")
 const r_mlh3 = useRef("")
 const r_fmh3 = useRef("")
 const r_fyh3 = useRef("")
 const r_pwd3 = useRef("")
 const r_mlh4 = useRef("")
 const r_fmh4 = useRef("")
 const r_fyh4 = useRef("")
 const r_pwd4 = useRef("")
 const r_mlh5 = useRef("")
 const r_fmh5 = useRef("")
 const r_fyh5 = useRef("")
 const r_pwd5 = useRef("")
 const r_mlh6 = useRef("")
 const r_fmh6 = useRef("")
 const r_fyh6 = useRef("")
 const r_pwd6 = useRef("")
 const r_mlh7 = useRef("")
 const r_fmh7 = useRef("")
 const r_fyh7 = useRef("")
 const r_pwd7 = useRef("")
 const r_mlh8 = useRef("")
 const r_fmh8 = useRef("")
 const r_fyh8 = useRef("")
 const r_pwd8 = useRef("")

const r_Fseed = useRef("")
const r_Rangeland = useRef("")
const r_Fsn = useRef("")
const r_Fsn1 = useRef("")
const r_Fsn2 = useRef("")
const r_Fsn3 = useRef("")
const r_Fsn4 = useRef("")
const r_Fsn5 = useRef("")
const r_Fsn6 = useRef("")
const r_Fsn7 = useRef("")
const r_Fsn8 = useRef("")
const r_Fsn9 = useRef("")
const r_Fsn10 = useRef("")
const r_Fsn11 = useRef("")
const r_Fsn12 = useRef("")
const r_Fsn13 = useRef("")
const r_Fsn14 = useRef("")
const r_Fsn15 = useRef("")
const r_Fsn16 = useRef("")
const r_Fsn17 = useRef("")
const r_Fsn18 = useRef("")
const r_Fsn19 = useRef("")
const r_Fsn20 = useRef("")
const r_Fsn21 = useRef("")
const r_Fsn22 = useRef("")
const r_Fsn23 = useRef("")
const r_Qplanted = useRef("")
const r_Qgiven = useRef("")
const r_Bcategory = useRef("")
const r_Total = useRef("")
const r_Nofl= useRef("")
const r_Total1 = useRef("")
const r_Qplanted1 = useRef("")
const r_Fseedp = useRef("")
const r_Nosl = useRef("")
const r_Qp = useRef("")
const r_Qap = useRef("")
const r_Qfsh = useRef("")
const r_oter1 = useRef("")
const r_oter2 = useRef("")
const r_oter3 = useRef("")
const fna1 = useRef("")
const fna2 = useRef("")
const fna3 = useRef("")



 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

function clear_mem() {
 setmlh1("")
setfmh1("")
setfyh1("")
setpwd1("")
setmlh2("")
setfmh2("")
setfyh2("")
setpwd2("")
setmlh3("")
setfmh3("")
setfyh3("")
setpwd3("")
setmlh4("")
setfmh4("")
setfyh4("")
setpwd4("")
setmlh5("")
setfmh5("")
setfyh5("")
setpwd5("")
setmlh6("")
setfmh6("")
setfyh6("")
setpwd6("")
setmlh7("")
setfmh7("")
setfyh7("")
 setpwd7("")
 setmlh8("")
 setfmh8("")
 setfyh8("")
 setpwd8("")
 setCamp("")
 setFseed("")
 setRangeland("")
 setFsn("")
 setFsn1("")
 setFsn2("")
 setFsn3("")
 setFsn4("")
 setFsn5("")
 setFsn6("")
 setFsn7("")
 setQplanted("")
 setQgiven("")
 setBcategry("")
 setTotal("")
 setTotalp("")
 setNofl("")
 setTotal1("")
 setQplanted1("")
 setFseedp("")
 setNosl("")
 setQp("")
 setQap("")
 setQfsh("")
 setthepos("")
 setindes("")
 setother1("")
 setother2("")
 setother3("")
 setoter("")
}

function clearchek() {
// r_Fsn.current.checked = false
// r_Fsn1.current.checked = false
// r_Fsn2.current.checked = false
// r_Fsn3.current.checked = false
// r_Fsn4.current.checked = false
// r_Fsn5.current.checked = false
// r_Fsn6.current.checked = false
// r_Fsn7.current.checked = false
// r_Fsn8.current.checked = false
// r_Fsn9.current.checked = false
// r_Fsn10.current.checked = false
// r_Fsn11.current.checked = false
// r_Fsn12.current.checked = false
// r_Fsn13.current.checked = false
// r_Fsn14.current.checked = false
// r_Fsn15.current.checked = false
// r_Fsn16.current.checked = false
// r_Fsn17.current.checked = false
// r_Fsn18.current.checked = false
// r_Fsn19.current.checked = false
// r_Fsn20.current.checked = false
// r_Fsn21.current.checked = false
// r_Fsn22.current.checked = false
// r_Fsn23.current.checked = false
// fna1.current.checked = false
// fna2.current.checked = false
// fna3.current.checked = false
}


const volt = document.getElementById("mini_box3")

function clearbencat() {
 r_mlh1.current.value = ""
 r_fmh1.current.value = ""
 r_fyh1.current.value = ""
 r_pwd1.current.value = ""
 r_mlh2.current.value = ""
 r_fmh2.current.value = ""
 r_fyh2.current.value = ""
 r_pwd2.current.value = ""
 r_mlh3.current.value = ""
 r_fmh3.current.value = ""
 r_fyh3.current.value = ""
 r_pwd3.current.value = ""
 r_mlh4.current.value = ""
 r_fmh4.current.value = ""
 r_fyh4.current.value = ""
 r_pwd4.current.value = ""
 r_mlh5.current.value = ""
 r_fmh5.current.value = ""
 r_fyh5.current.value = ""
 r_pwd5.current.value = ""
 r_mlh6.current.value = ""
 r_fmh6.current.value = ""
 r_fyh6.current.value = ""
 r_pwd6.current.value = ""
 r_mlh7.current.value = ""
 r_fmh7.current.value = ""
 r_fyh7.current.value = ""
 r_pwd7.current.value = ""
 r_mlh8.current.value = ""
 r_fmh8.current.value = ""
 r_fyh8.current.value = ""
 r_pwd8.current.value = ""
 r_oter1.current.value = ""
 r_oter2.current.value = ""
 r_oter3.current.value = ""
 r_camp.current.value = ""
}

function clearform(){
  r_Fseed.current.value = ""
  r_Rangeland.current.value = ""
  r_Fsn.current.value = ""
  r_Fsn1.current.value = ""
  r_Fsn2.current.value = ""
  r_Fsn3.current.value = ""
  r_Fsn4.current.value = ""
  r_Fsn5.current.value = ""
  r_Fsn6.current.value = ""
  r_Fsn7.current.value = ""
  r_Fsn8.current.value = ""
  r_Total.current.value = ""
  r_Nofl.current.value = ""
  r_Total1.current.value = ""
  r_Fseedp.current.value = ""
  r_Nosl.current.value = ""
  r_Qp.current.value = ""
  r_Qap.current.value = ""
  r_Qfsh.current.value = ""
  r_Qgiven.current.value =""
  r_Qplanted1.current.value = ""
  r_Qplanted.current.value = ""
  r_Bcategory.current.value = ""
}




  
 function _thepoop1() {
  return(
    <div id="" onClick={e=> skipchild(e)} style={_thepos(1)} ><div style={{height:"10px"}} ></div>
    <div id="inpthader1_b" > Beneficiary category </div>
    <div id="inpthader1_b" > Velvet Beans </div>
    <div style={{height:"10px"}} ></div>
    <table style={{width:"100%"}} >
     <tr><th id="t1" >Beneficiary </th><th id="t1" >Number </th></tr>
    <tr><td id="table_mini" >  Male adults  </td><td id="table_mini" >  <input  ref={r_mlh1} onChange={e=> setmlh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0"  />  </td></tr>
    <tr><td id="table_mini" >  Female adults  </td><td id="table_mini" >  <input ref={r_fmh1} onChange={e=> setfmh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td> </tr>
    <tr><td id="table_mini" >  Female youths  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Persons with disability   </td><td id="table_mini" >  <input ref={r_pwd1} onChange={e=> setpwd1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity planted (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity given (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Total area planted (ha)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    </table><div style={{height:"20px"}} ></div>
    </div>
  )
 }

 function _thepoop2() {
  return(
    <div onClick={e=> skipchild(e)} id="                          " style={_thepos(2)} ><div style={{height:"10px"}} ></div>
    <div id="inpthader1_b" > Beneficiary category </div>
    <div style={{height:"10px"}} ></div>
    <table style={{width:"100%"}} >
    <tr><th id="t1" >Beneficiary </th><th id="t1" >Number </th></tr>
    <tr><td id="table_mini" >  Male adults  </td><td id="table_mini" >  <input ref={r_mlh2} onChange={e=> setmlh2(e.currentTarget.value)}  id="mini_box3" type='number' min="0"  />  </td></tr>
    <tr><td id="table_mini" >  Female adults  </td><td id="table_mini" >  <input ref={r_fmh2} onChange={e=> setfmh2(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Female youths  </td><td id="table_mini" >  <input ref={r_fyh2} onChange={e=> setfyh2(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Persons with disability   </td><td id="table_mini" >  <input ref={r_pwd2} onChange={e=> setpwd2(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity planted (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity given (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Total area planted (ha)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    </table><div style={{height:"20px"}} ></div>
    </div>
  )
 }
 function _thepoop3() {
  return(
    <div onClick={e=> skipchild(e)} id="                          " style={_thepos(3)} ><div style={{height:"10px"}} ></div>
    <div id="inpthader1_b" > Beneficiary category </div>
    <div style={{height:"10px"}} ></div>
    <table style={{width:"100%"}} >
    <tr><th id="t1" >Beneficiary </th> <th id="t1" >Number </th></tr>
    <tr><td id="table_mini" >  Male adults  </td><td id="table_mini" >  <input ref={r_mlh3} onChange={e=> setmlh3(e.currentTarget.value)}  id="mini_box3" type='number' min="0"  />  </td></tr>
    <tr><td id="table_mini" >  Female adults  </td><td id="table_mini" >  <input ref={r_fmh3} onChange={e=> setfmh3(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Female youths  </td><td id="table_mini" >  <input ref={r_fyh3} onChange={e=> setfyh3(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Persons with disability   </td><td id="table_mini" >  <input ref={r_pwd3} onChange={e=> setpwd3(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity planted (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity given (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Total area planted (ha)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    </table>
              <div style={{height:"20px"}} ></div>
    </div>
  )
 }
 function _thepoop4() {
  return(
    <div onClick={e=> skipchild(e)} id="                          " style={_thepos(4)} ><div style={{height:"10px"}} ></div>
    <div id="inpthader1_b" > Beneficiary category </div>
    <div style={{height:"10px"}} ></div>
    <table style={{width:"100%"}} >
    <tr><th id="t1" >Beneficiary </th><th id="t1" >Number </th></tr>
    <tr><td id="table_mini" >  Male adults  </td><td id="table_mini" >  <input ref={r_mlh4} onChange={e=> setmlh4(e.currentTarget.value)}  id="mini_box3" type='number' min="0"  />  </td></tr>
    <tr><td id="table_mini" >  Female adults  </td><td id="table_mini" >  <input ref={r_fmh4} onChange={e=> setfmh4(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Female youths  </td><td id="table_mini" >  <input ref={r_fyh4} onChange={e=> setfyh4(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr><tr>
    <td id="table_mini" >  Persons with disability   </td><td id="table_mini" >  <input ref={r_pwd4} onChange={e=> setpwd4(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity planted (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity given (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Total area planted (ha)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    </table><div style={{height:"20px"}} ></div>
    </div>
  )
 }
 function _thepoop5() {
  return(
    <div onClick={e=> skipchild(e)} id="                          " style={_thepos(5)} ><div style={{height:"10px"}} ></div>
    <div id="inpthader1_b" > Beneficiary category </div>
    <div style={{height:"10px"}} ></div>
    <table style={{width:"100%"}} >
    <tr><th id="t1" >Beneficiary </th><th id="t1" >Number </th> </tr>
    <tr><td id="table_mini" >  Male adults  </td><td id="table_mini" >  <input ref={r_mlh5} onChange={e=> setmlh5(e.currentTarget.value)}  id="mini_box3" type='number' min="0"  />  </td></tr>
    <tr><td id="table_mini" >  Female adults  </td><td id="table_mini" >  <input ref={r_fmh5} onChange={e=> setfmh5(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Female youths  </td><td id="table_mini" >  <input ref={r_fyh5} onChange={e=> setfyh5(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Persons with disability   </td><td id="table_mini" >  <input ref={r_pwd5} onChange={e=> setpwd5(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity planted (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity given (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Total area planted (ha)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    </table><div style={{height:"20px"}} ></div>
    </div>
  )
 }
 function _thepoop6() {
  return(
    <div onClick={e=> skipchild(e)} id="                          " style={_thepos(6)} ><div style={{height:"10px"}} ></div>
    <div id="inpthader1_b" > Beneficiary category </div>
    <div style={{height:"10px"}} ></div>
    <table style={{width:"100%"}} >
    <tr><th id="t1" >Beneficiary </th><th id="t1" >Number </th></tr><tr>
    <td id="table_mini" >  Male adults  </td><td id="table_mini" >  <input ref={r_mlh6} onChange={e=> setmlh6(e.currentTarget.value)}  id="mini_box3" type='number' min="0"  />  </td></tr>
    <tr><td id="table_mini" >  Female adults  </td><td id="table_mini" >  <input ref={r_fmh6} onChange={e=> setfmh6(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Female youths  </td><td id="table_mini" >  <input ref={r_fyh6} onChange={e=> setfyh6(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Persons with disability   </td><td id="table_mini" >  <input ref={r_pwd6} onChange={e=> setpwd6(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity planted (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity given (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Total area planted (ha)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    </table><div style={{height:"20px"}} ></div>
    </div>
  )
 }
 function _thepoop7() {
  return(
    <div onClick={e=> skipchild(e)} id="                          " style={_thepos(7)} ><div style={{height:"10px"}} ></div>
    <div id="inpthader1_b" > Beneficiary category </div>
    <div style={{height:"10px"}} ></div>
    <table style={{width:"100%"}} >
    <tr> <th id="t1" >Beneficiary </th><th id="t1" >Number </th></tr>
    <tr><td id="table_mini" >  Male adults  </td><td id="table_mini" >  <input ref={r_mlh7} onChange={e=> setmlh7(e.currentTarget.value)}  id="mini_box3" type='number' min="0"  />  </td></tr>
    <tr><td id="table_mini" >  Female adults  </td><td id="table_mini" >  <input ref={r_fmh7} onChange={e=> setfmh7(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Female youths  </td><td id="table_mini" >  <input ref={r_fyh7} onChange={e=> setfyh7(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td> </tr>
    <tr><td id="table_mini" >  Persons with disability   </td><td id="table_mini" >  <input ref={r_pwd7} onChange={e=> setpwd7(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity planted (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity given (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Total area planted (ha)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    </table><div style={{height:"20px"}} ></div>
    </div>
  )
 }
 function _thepoop8() {
  return(
    <div onClick={e=> skipchild(e)} id="                          " style={_thepos(8)} ><div style={{height:"10px"}} ></div>
    <div id="inpthader1_b" > Beneficiary category </div>
    <div style={{height:"10px"}} ></div>
    <table style={{width:"100%"}} >
    <tr><th id="t1" >Beneficiary </th><th id="t1" >Number </th></tr><tr>
    <td id="table_mini" >  Male adults  </td><td id="table_mini" >  <input ref={r_mlh8} onChange={e=> setmlh8(e.currentTarget.value)}  id="mini_box3" type='number' min="0"  />  </td></tr>
    <tr><td id="table_mini" >  Female adults  </td><td id="table_mini" >  <input ref={r_fmh8} onChange={e=> setfmh8(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Female youths  </td><td id="table_mini" >  <input ref={r_fyh8} onChange={e=> setfyh8(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Persons with disability   </td><td id="table_mini" >  <input ref={r_pwd8} onChange={e=> setpwd8(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td> </tr>
    <tr><td id="table_mini" >  Quantity planted (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Quantity given (kg)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    <tr><td id="table_mini" >  Total area planted (ha)  </td><td id="table_mini" >  <input ref={r_fyh1} onChange={e=> setfyh1(e.currentTarget.value)}  id="mini_box3" type='number' min="0" />  </td></tr>
    </table><div style={{height:"20px"}} ></div>
    </div>
  )
 }


const senditem1 = {
  Provienceapproval:"",
  distapproval:"",
  constapproival:"",
  wardapproival:"",
  p_Admin:"",
  D_Admin:"",
  C_Admin:"",
  W_Admin:"",
  editable:"y",
  email:i.u_email,
  Province:Province,
  District:District,
  Cons:Cons,
  w:w,
  Camp:Camp,
  Coordinate:i.Coordinate,
  Fseed:Fseed,
  indes:indes,
  Rangeland:Rangeland,
  Fsn:Fsn,
  Fsn1:Fsn1,
  Fsn2:Fsn2,
  Fsn3:Fsn3,
  Fsn4:Fsn4,
  Fsn5:Fsn5,
  Fsn6:Fsn6,
  Fsn7:Fsn7,
  oter:oter,
  Qplanted:Qplanted,
  Qgiven:Qgiven,
  Bcategory:Bcategory,
  Totalp:Totalp,
  mlh1:mlh1,
  fmh1:fmh1,
  fyh1:fyh1,
  pwd1:pwd1,
  mlh2:mlh2,
  fmh2:fmh2,
  fyh2:fyh2,
  pwd2:pwd2,
  mlh3:mlh3,
  fmh3:fmh3,
  fyh3:fyh3,
  pwd3:pwd3,
  mlh4:mlh4,
  fmh4:fmh4,
  fyh4:fyh4,
  pwd4:pwd4,
  mlh5:mlh5,
  fmh5:fmh5,
  fyh5:fyh5,
  pwd5:pwd5,
  mlh6:mlh6,
  fmh6:fmh6,
  fyh6:fyh6,
  pwd6:pwd6,
  mlh7:mlh7,
  fmh7:fmh7,
  fyh7:fyh7,
  pwd7:pwd7,
  mlh8:mlh8,
  fmh8:fmh8,
  fyh8:fyh8,
  pwd8:pwd8,
} 


const senditem2 = {
  Provienceapproval:"",
  distapproval:"",
  constapproival:"",
  wardapproival:"",
  p_Admin:"",
  D_Admin:"",
  C_Admin:"",
  W_Admin:"",
  editable:"y",
  email:i.u_email,
  Province:Province,
  District:District,
  Cons:Cons,
  w:w,
  Coordinate:Coordinate,
  Fseed:Fseed,
  Rangeland:Rangeland,
  Nofl:Nofl,
  Fsn:Fsn,
  Fsn1:Fsn1,
  Fsn2:Fsn2,
  Fsn3:Fsn3,
  Fsn4:Fsn4,
  Fsn5:Fsn5,
  Fsn6:Fsn6,
  Fsn7:Fsn7,
  oter:oter,
  Qplanted:Qplanted1,
  Total1:Total1,
  mlh1:mlh1,
  fmh1:fmh1,
  fyh1:fyh1,
  pwd1:pwd1,
  mlh2:mlh2,
  fmh2:fmh2,
  fyh2:fyh2,
  pwd2:pwd2,
  mlh3:mlh3,
  fmh3:fmh3,
  fyh3:fyh3,
  pwd3:pwd3,
  mlh4:mlh4,
  fmh4:fmh4,
  fyh4:fyh4,
  pwd4:pwd4,
  mlh5:mlh5,
  fmh5:fmh5,
  fyh5:fyh5,
  pwd5:pwd5,
  mlh6:mlh6,
  fmh6:fmh6,
  fyh6:fyh6,
  pwd6:pwd6,
  mlh7:mlh7,
  fmh7:fmh7,
  fyh7:fyh7,
  pwd7:pwd7,
  mlh8:mlh8,
  fmh8:fmh8,
  fyh8:fyh8,
  pwd8:pwd8,
}


const senditem3 = {
  Provienceapproval:"",
  distapproval:"",
  constapproival:"",
  wardapproival:"",
  p_Admin:"",
  D_Admin:"",
  C_Admin:"",
  W_Admin:"",
  editable:"y",
  email:i.u_email,
  Province:Province,
  District:District,
  Cons:Cons,
  w:w,
  Coordinate:Coordinate,
  Rangeland:Rangeland,
  Fseedp:Fseedp,
  Nosl:Nosl,
  Fsn:Fsn,
  Fsn1:Fsn1,
  Fsn2:Fsn2,
  Fsn3:Fsn3,
  Fsn4:Fsn4,
  Fsn5:Fsn5,
  Fsn6:Fsn6,
  Fsn7:Fsn7,
  oter:oter,
  Qp:Qp,
  Qap:Qap,
  Qfsh:Qfsh,
  mlh1:mlh1,
  fmh1:fmh1,
  fyh1:fyh1,
  pwd1:pwd1,
  mlh2:mlh2,
  fmh2:fmh2,
  fyh2:fyh2,
  pwd2:pwd2,
  mlh3:mlh3,
  fmh3:fmh3,
  fyh3:fyh3,
  pwd3:pwd3,
  mlh4:mlh4,
  fmh4:fmh4,
  fyh4:fyh4,
  pwd4:pwd4,
  mlh5:mlh5,
  fmh5:fmh5,
  fyh5:fyh5,
  pwd5:pwd5,
  mlh6:mlh6,
  fmh6:fmh6,
  fyh6:fyh6,
  pwd6:pwd6,
  mlh7:mlh7,
  fmh7:fmh7,
  fyh7:fyh7,
  pwd7:pwd7,
  mlh8:mlh8,
  fmh8:fmh8,
  fyh8:fyh8,
  pwd8:pwd8,
} 

  function sifnot() {
    if(dp==="dp1"){ifnot1()}else
    if(dp==="dp2"){ifnot2()}else
    if(dp==="dp3"){ifnot3()}else{}
  }

  function ifnot1() {
    //if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(w ===""){i._msg("please select ward")}else{send1()}
     
    //if(Fseed===""){i._msg("please enter missing field")}else
    //if(indes===""){i._msg("please enter missing field")}else
    //if(Rangeland===""){i._msg("please enter missing field")}else
    //if(oter===""){i._msg("please enter missing field")}else
    //if(Qgiven===""){i._msg("please enter missing field")}else
    //if(Bcategory===""){i._msg("please enter missing field")}else
    //if(Total===""){i._msg("please enter missing field")}else
    //if(Totalp===""){i._msg("please enter missing field")}else{send1()}
  }
  
  
  function ifnot2() {
    //if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(w ===""){i._msg("please select ward")}else{send2()}

    //if(Fseed===""){i._msg("please enter missing field")}else
    //if(Rangeland===""){i._msg("please enter missing field")}else
    //if(Nofl===""){i._msg("please enter missing field")}else
    //if(oter===""){i._msg("please enter missing field")}else
    //if(Qplanted===""){i._msg("please enter missing field")}else
    //if(Total1===""){i._msg("please enter missing field")}else
  //{send2()}
  }
  function ifnot3() {
    //if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(i.Coordinate ==="None"){i._msg("Generate Your Coordinates ")}else
    if(w ===""){i._msg("please select ward")}else{send3()}

    //if(Rangeland===""){i._msg("please enter missing field")}else
    //if(Fseedp===""){i._msg("please enter missing field")}else
    //if(oter===""){i._msg("please enter missing field")}else
    //if(Qp===""){i._msg("please enter missing field")}else
    //if(Qap===""){i._msg("please enter missing field")}else
    //if(Qfsh===""){i._msg("please enter missing field")}else
  //{send3()}
  }



function send1() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/livestocknutrition/add/",senditem1)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();clearbencat();clearchek();clear_mem();window.scrollTo(0, 0);clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 
function send2() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/livestocknutrition/add/",senditem2)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();clearbencat();clearchek();clear_mem();window.scrollTo(0, 0);clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 
function send3() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/livestocknutrition/add/",senditem3)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();clearbencat();clearchek();clear_mem();window.scrollTo(0, 0);clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 


 function update() {
  socket.emit("remote","Update")
 }
 

 function rts(i) { if(thepos===0){setthepos(i)}else{setthepos(0)} }
 function _dp(i,x) { if(i===x){return({display:"block"})}else{return({display:"none"})}}
 function _thepos(i) { if(thepos===i){return({display:"block"})}else{return({display:"none"})}}

 function skipchild(e) {
  if(e.nativeEvent) {
    e.nativeEvent.preventDefault();
    e.nativeEvent.stopPropagation();
  }else
  e.preventDefault();
  e.stopPropagation();
}


{/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"Livestock Nutrition",
  coment:comnote,
  id:Codegen(),

}

function comm() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/coment/add/",sendcmt)
  .then(function (res){ i.setpopi(0);setcomnote("");r_comt.current.value="";ifin() })
  .catch(function (error) {  });
 } 

 
 function skipchild(e) {
  if(e.nativeEvent) {
    e.nativeEvent.preventDefault();
    e.nativeEvent.stopPropagation();
  }else
  e.preventDefault();
  e.stopPropagation();
}


 function ifmm() { if(comtrans==="mini"){setcomtrans("maxi")}else{setcomtrans("mini")} }
 function ifout() { setcomtrans("maxi") }
 function ifin() { setcomtrans("mini") }
 function inv(i) { if(i==="Rangeland"){return({display:"block"})}else{return({display:"none"})}}

 
{/*-------------------------------------------------------------------------------------------------------------------*/}

  return (     
    
    <div  onClick={e=> setthepos(0)} >


      {/*-------------------------------------------------------------------------------------------------------------------*/}
            <div id={comtrans} onClick={e=> ifout()} >
              <div id="" ></div>
            <div id="form_input_div2" > <textarea ref={r_comt} onChange={e=> setcomnote(e.currentTarget.value) } id="form_input2" type='text' placeholder="Comment" />  </div>
              <div id="comment" onClick={e=> comm() } >Send</div>
              <div id="closebtt" onClick={e=> {skipchild(e);ifin()} } >+</div>
            </div>
      
              <div id="iconpop" onClick={e=> ifmm()}  ><img id="img" alt="img" src={note} /></div>
      
      {/*-------------------------------------------------------------------------------------------------------------------*/}
      

      <div>
      </div>
      <div style={_lscr(1)} >
  <div id="Overcover_centralizer2" style={_flashload(1)} >
    <div id="processing" >
      <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
      </div>
      </div>
   </div>


    <div id="form_header" > Livestock Nutrition </div>
  <div id="dual_form" >
  <div id="form_dyn">


      <div id="div_sep" >
        <Ward  wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w}  />
          <div id="corrds" onClick={e=> i.get_geo() /*setscr(2)*/} >Generate Coordinate</div>
          <div style={{fontSize:"12px"}} onClick={e=> i.get_geo()} >Coordinate: {i.Coordinate}</div>
          <div style={{height:"10px"}} ></div>

      <div><Camps ref={r_camp} setCamp={setCamp} r_camp={r_camp} /></div>
 
          
          
    <div id="inpthader" >Select Seed Distribution / Production</div>
    <select  id="form_pulldown" onChange={e=> {setdp(e.currentTarget.value);clearchek();clear_mem();clearbencat()}} >
          <option value=""> Select Seed Distribution   </option> 
          <option value="dp1"> Forage Seed Distribution </option> 
          <option value="dp2"> Pasture Demonstration Plots </option>
          <option value="dp3"> Forage Seed Production </option>
          </select >


<div style={_dp(dp,"dp1")} >
      <div id="inpthader1_b"  > Forage Seed Distribution </div>
<div style={{height:"20px"}} ></div>
<div id="line" ></div>
{/*----------------------------------------------------------------------------------------------------------------------------------------------------------------*/}
<div style={{height:"20px"}} ></div>
          <div id="inpthader" > Name of project/institution distributing  forage seed </div>
          <div id="form_input_div" > <input    ref={r_Fseed} onChange={e=> setFseed(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
          
          <div id="inpthader" > Intended Destination </div>
    <select  id="form_pulldown"  onChange ={e=> setindes(e.currentTarget.value)} >
          <option value ="">Select </option> 
          <option value="On-farm"> On-farm  </option> 
          <option value="Rangeland"> Rangeland </option>
          </select >
          
          <div id="inpthader" style={inv(indes)} > Name of rangeland </div>
          <div id="form_input_div" style={inv(indes)} > <input ref={r_Rangeland} onChange={e=> setRangeland(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>

          <div  > 
          <div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > Forage seed name </div>
          <div style={{height:"10px"}} ></div>
          <div id="plex"  >  <div id="olx" onClick={e=> {skipchild(e);rts(1)}} >▼ Velvet Beans   </div>  {_thepoop1(1)} </div> 
          <div id="plex"  >  <div id="olx" onClick={e=> {skipchild(e);rts(2)}} >▼ Sunhemp        </div>  {_thepoop2(2)} </div> 
          <div id="plex"  >  <div id="olx" onClick={e=> {skipchild(e);rts(3)}} >▼ Dolichos Lablab</div>  {_thepoop3(3)} </div> 
          <div id="plex"  >  <div id="olx" onClick={e=> {skipchild(e);rts(4)}} >▼ Cowpeas        </div>  {_thepoop4(4)} </div> 
          <div id="plex"  >  <div id="olx" onClick={e=> {skipchild(e);rts(5)}} >▼ Stylosanthes   </div>  {_thepoop5(5)} </div> 
          <div id="plex"  >  <div id="olx" onClick={e=> {skipchild(e);rts(6)}} >▼ Bracharia      </div>  {_thepoop6(6)} </div> 
          <div id="plex"  >  <div id="olx" onClick={e=> {skipchild(e);rts(7)}} >▼ Sugar graze    </div>  {_thepoop7(7)} </div> 
          <div id="plex"  >  <div id="olx" onClick={e=> {skipchild(e);rts(8)}} >▼ Rhodes grass   </div>  {_thepoop8(8)} </div> 
          <div style={{height:"20px"}} ></div>
          <div id="form_input_div" style={_setothaer1("true")} > <input   ref={r_oter1} onChange={e=>  setoter(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
            
          </div>


</div>

{/*----------------------------------------------------------------------------------------------------------------------------------------------------------------*/}
<div style={_dp(dp,"dp2")} >

          <div id="inpthader1_b"  > Pasture Demonstration Plots </div>
<div style={{height:"20px"}} ></div>
<div id="line" ></div>
<div style={{height:"20px"}} ></div>
          <div id="inpthader" > Name of site/location </div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""    ref={r_Nofl} onChange={e=>  setNofl(e.currentTarget.value)}/>  </div>
          
          <div id="inpthader" onChange={e=> (e.currentTarget.value)} > Intended Destination </div>
    <select  id="form_pulldown" onChange={e=> setfute(e.currentTarget.value) }  >
          <option value=""> Select  </option>
          <option value="On-farm "> On-farm  </option>
          <option value="Rangeland"> Rangeland </option>
          </select >

                    <div id="inpthader" style={inv(fute)} > Name of rangeland </div>
          <div id="form_input_div" style={inv(fute)} > <input   ref={r_Rangeland} onChange={e=> setRangeland(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
          
          <div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > Name of planted forage seed  </div>
          <div style={{height:"10px"}} ></div>
          <div id="plex"  > <div id="olx" onClick={e=> {skipchild(e);rts(1)}} >▼ Velvet Beans   </div> {_thepoop1(1)} </div> 
          <div id="plex"  > <div id="olx" onClick={e=> {skipchild(e);rts(2)}} >▼ Sunhemp        </div> {_thepoop2(2)} </div> 
          <div id="plex"  > <div id="olx" onClick={e=> {skipchild(e);rts(3)}} >▼ Dolichos Lablab</div> {_thepoop3(3)} </div> 
          <div id="plex"  > <div id="olx" onClick={e=> {skipchild(e);rts(4)}} >▼ Cowpeas        </div> {_thepoop4(4)} </div> 
          <div id="plex"  > <div id="olx" onClick={e=> {skipchild(e);rts(5)}} >▼ Stylosanthes   </div> {_thepoop5(5)} </div> 
          <div id="plex"  > <div id="olx" onClick={e=> {skipchild(e);rts(6)}} >▼ Bracharia      </div> {_thepoop6(6)} </div> 
          <div id="plex"  > <div id="olx" onClick={e=> {skipchild(e);rts(7)}} >▼ Sugar graze    </div> {_thepoop7(7)} </div> 
          <div id="plex"  > <div id="olx" onClick={e=> {skipchild(e);rts(8)}} >▼ Rhodes grass   </div> {_thepoop8(8)} </div> 
          <div style={{height:"20px"}} ></div>
          <div id="form_input_div" style={_setothaer2()} > <input   ref={r_oter2} onChange={e=>  setoter(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>



</div>


{/*----------------------------------------------------------------------------------------------------------------------------------------------------------------*/}
<div style={_dp(dp,"dp3")} >
      <div id="inpthader1_b"  > Forage Seed Production </div>
      <div style={{height:"20px"}} ></div>
      <div id="line" ></div>
          <div id="inpthader" >Name of producer</div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""    ref={r_Fseedp} onChange={e=> setFseedp(e.currentTarget.value)}/>  </div>
          <div id="inpthader" >Name of site/location</div>
          <div id="form_input_div" > <input  id="form_input" type='text' placeholder=""  ref={r_Nosl} onChange={e=>  setNosl(e.currentTarget.value)} />  </div>
          <div id="inpthader" > Name of forage seed planted </div>
          
          <div style={{height:"20px"}} ></div>
          <div id="inpthader1_b" > Name of planted forage seed  </div>
          <div style={{height:"10px"}} ></div>
          <div id="plex"> <div id="olx" onClick={e=> {skipchild(e);rts(1)}} >▼ Velvet Beans   </div> {_thepoop1(1)} </div> 
          <div id="plex"> <div id="olx" onClick={e=> {skipchild(e);rts(2)}} >▼ Sunhemp        </div> {_thepoop2(2)} </div> 
          <div id="plex"> <div id="olx" onClick={e=> {skipchild(e);rts(3)}} >▼ Dolichos Lablab</div> {_thepoop3(3)} </div> 
          <div id="plex"> <div id="olx" onClick={e=> {skipchild(e);rts(4)}} >▼ Cowpeas        </div> {_thepoop4(4)} </div> 
          <div id="plex"> <div id="olx" onClick={e=> {skipchild(e);rts(5)}} >▼ Stylosanthes   </div> {_thepoop5(5)} </div> 
          <div id="plex"> <div id="olx" onClick={e=> {skipchild(e);rts(6)}} >▼ Bracharia      </div> {_thepoop6(6)} </div> 
          <div id="plex"> <div id="olx" onClick={e=> {skipchild(e);rts(7)}} >▼ Sugar graze    </div> {_thepoop7(7)} </div> 
          <div id="plex"> <div id="olx" onClick={e=> {skipchild(e);rts(8)}} >▼ Rhodes grass   </div> {_thepoop8(8)} </div> 
          <div style={{height:"20px"}} ></div>
          <div id="form_input_div" style={_setothaer3()} > <input   ref={r_oter3} onChange={e=>  setoter(e.currentTarget.value)} id="form_input" type='text' placeholder="" />  </div>
          

</div>
          
  </div>
        
      </div>



    </div>


    <div style={{height:"10px"}} ></div>
    <div id="p_save"   >
    <div id="save" onClick={e=> sifnot() /*setscr(2)*/} >Submit</div>
    </div>

    <div style={{height:"20px"}} ></div>



    
</div>


{/*---------------------------------------------------------------------------------------------*/}



  </div>

  )
 
}
