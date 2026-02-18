import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';


import Ward  from './ward.js';
import loading from './assets/loading.svg';
import './App.css';
import Codegen from './Codegen.js';
import note from './assets/note.svg';

export default function FeedProductionReport(i) {


const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
function clk(i) {  i() }
const clear_w = useRef("")

function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("") }


const [Coordinate, setCoordinate] = useState("")
const [screen, setscreen] = useState(1)
const [scr, setscr] = useState(1)

const main = useRef("")
const main2 = useRef("")


const [fft, setfft] = useState(0)
const [other, setother] = useState("")

const [noc, setnoc] = useState("")
const [cont, setcont] = useState("")
const [tpin, settpin] = useState("")
const [prcra, setprcra] = useState("")
const [caf, setcaf] = useState("")
const [shp, setshp] = useState("")
const [pig, setpig] = useState("")
const [broi, setbroi] = useState("")
const [lay, setlay] = useState("")
const [fih, setfih] = useState("")
const [prc, setprc] = useState("")
const [prod, setprod] = useState("")
const [lsales, setlsales] = useState("")
const [exp, setexp] = useState("")
const [cmt, setcmt] = useState("")
 


 const r_noc = useRef("")
 const r_cont = useRef("")
 const r_tpin = useRef("")
 const r_prcra = useRef("")
 const r_caf = useRef("")
 const r_shp = useRef("")
 const r_pig = useRef("")
 const r_broi = useRef("")
 const r_lay = useRef("")
 const r_fih = useRef("")
 const r_prc = useRef("")
 const r_prod = useRef("")
 const r_lsales = useRef("")
 const r_exp = useRef("")
 const r_cmt = useRef("")


 
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _lscr(i) { if(scr === i){ return({display:"block"}) }else{ return({display:"none"})} }

function clearform() {
  r_noc.current.value = ""
  r_cont.current.value = ""
  r_tpin.current.value = ""
  r_prcra.current.value = ""
  r_caf.current.checked = false
  r_shp.current.checked = false
  r_pig.current.checked = false
  r_broi.current.checked = false
  r_lay.current.checked = false
  r_fih.current.checked = false
  r_prc.current.value = ""
  r_prod.current.value = ""
  r_lsales.current.value = ""
  r_exp.current.value = ""
  r_cmt.current.value = ""
}

const senditem = {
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
    Coordinate:i.Coordinate,
    noc:noc,
    cont:cont,
    tpin:tpin,
    prcra:prcra,
    caf:caf,
    shp:shp,
    pig:pig,
    broi:broi,
    lay:lay,
    fih:fih,
    prc:prc,
    prod:prod,
    lsales:lsales,
    exp:exp,
    cmt:cmt,
    id:Codegen()
}

  function Clearmem() {
    setnoc("")
    setcont("")
    settpin("")
    setprcra("")
    setcaf("")
    setshp("")
    setpig("")
    setbroi("")
    setlay("")
    setfih("")
    setprc("")
    setprod("")
    setlsales("")
    setexp("")
    setcmt("")
  }


  function ifnot() {
    if(1!=1){i._msg("Error please restart App or re-sign-in")}else 
    if(Province===""){i._msg("Please select Province")}else
    if(District===""){i._msg("please select district")}else
    if(Cons ===""){i._msg("please select Constituency")}else
    if(w ===""){i._msg("please select ward")}else
    
    if(noc===""){i._msg("Please enter missing field")}else
    if(cont===""){i._msg("Please enter missing field")}else
    if(tpin===""){i._msg("Please enter missing field")}else
    if(prcra===""){i._msg("Please enter missing field")}else
    if(prc===""){i._msg("Please enter missing field")}else
    if(prod===""){i._msg("Please enter missing field")}else
    if(lsales===""){i._msg("Please enter missing field")}else
    if(exp===""){i._msg("Please enter missing field")}else
    if(cmt===""){i._msg("Please enter missing field")}else{send()}
  }

function _sgf1(i) { if(fft === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _others(i) { if(other === "other"){ return({display:"block"}) }else{ return({display:"none"})} }





function send() {
  i.setpopi(1)
  axios.post("https://zmdb.onrender.com/feedproductionreport/add/",senditem)
  .then(function (res){ i.setpopi(0);setscr(1);clearform();window.scrollTo(0, 0);Clearmem();clear_ward();i.setCoordinate("None") })
  .catch(function (error) {  });
 } 



{/*-------------------------------------------------------------------------------------------------------------*/}

 const [comnote, setcomnote] = useState("")
 const [comtrans, setcomtrans] = useState("mini")
 const r_comt = useRef("")

const sendcmt = {
  module:"feedproductionreport",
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

 
{/*-------------------------------------------------------------------------------------------------------------------*/}

  return (     
    
    <div ref={main} >

{/*-------------------------------------------------------------------------------------------------------------------*/}
      <div id={comtrans} onClick={e=> ifout()} >
        <div id="" ></div>
      <div id="form_input_div2" > <textarea ref={r_comt} onChange={e=> setcomnote(e.currentTarget.value) } id="form_input2" type='text' placeholder="Comment" />  </div>
        <div id="comment" onClick={e=> comm() } >Send</div>
        <div id="closebtt" onClick={e=> {skipchild(e);ifin()} } >+</div>
      </div>

        <div id="iconpop" onClick={e=> ifmm()}  ><img id="img" alt="img" src={note} /></div>

{/*-------------------------------------------------------------------------------------------------------------------*/}


      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
       </div>

       <div id="dual_form" >
        

      <div id="form_dyn" >
        
        

      <div style={{height:"30px"}} ></div>
      <div id="inpthader"  >Stock Feed Production Reporting</div>
<div id="div_sep" >
              <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} k={clk} clear_w={clear_w} />
      <div id="inpthader"  >Name Of Company</div>
      <div id="form_input_div" > <input  ref={r_noc} onChange={e=> setnoc(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Contact</div>
      <div id="form_input_div" > <input  ref={r_cont} onChange={e=> setcont(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
                  <div id="inpthader"  >TPIN </div>
      <div id="form_input_div" > <input  ref={r_tpin} onChange={e=> settpin(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader"  >PACRA </div>
      <div id="form_input_div" > <input  ref={r_prcra} onChange={e=> setprcra(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div style={{height:"20px"}} ></div>
  
      <div id="inpthader1_b"  >Feed Type</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>


      
      <div  id="ch_option"> <input  ref={r_caf} onChange={e=> setcaf(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Cattle Feed </div>
      <div  id="ch_option"> <input  ref={r_shp} onChange={e=> setshp(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Sheep/Goats Feed </div>
      <div  id="ch_option"> <input  ref={r_pig} onChange={e=> setpig(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Pigs Feed </div>
     <div  id="ch_option"> <input  ref={r_broi}onChange={e=> setbroi(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Broilers Feed </div>
      <div  id="ch_option"> <input  ref={r_lay} onChange={e=> setlay(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Layers Feed </div>
      <div  id="ch_option"> <input  ref={r_fih} onChange={e=> setfih(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Fish Feed </div>
      <div style={{height:"20px"}} ></div>


      <select style={_sgf1(4)}  id="form_pulldown" >
            <option value="1">none</option> 
            </select >

      <select style={_sgf1(1)}  id="form_pulldown" >
            <option value="">select</option> 
            <option value="Starter">Starter</option> 
            <option value="Grower">Grower</option> 
            <option value="Finisher">Finisher</option> 
            </select >

            <select onChange={e=> setother(e.currentTarget.value)}  id="form_pulldown" >
            <option value="">select</option> 
            <option value="Starter">Starter</option> 
            <option value="Grower">Grower</option> 
            <option value="Layers Mash">Layers Mash</option> 
            <option value="other">others(specify)</option> 
            </select >
            <div id="form_input_div" style={_others()} > <input  ref={r_noc} onChange={e=> setnoc() } id="form_input" type='text' placeholder="others(specify)" />  </div>


            <div id="inpthader"  >Pricing  </div>
      <div id="form_input_div" > <input  ref={r_prc} onChange={e=> setprc(e.currentTarget.value) } id="form_input" type='number' min="0" placeholder="" />  </div>
            <div id="inpthader"  >Production Capacity (Mt)</div>
      <div id="form_input_div" > <input  ref={r_prod} onChange={e=> setprod(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Local Sales (Mt)</div>
      <div id="form_input_div" > <input  ref={r_lsales} onChange={e=> setlsales(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Exports (Mt)</div>
      <div id="form_input_div" > <input  ref={r_exp} onChange={e=> setexp(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
      <div id="inpthader"  >Comments</div>
      <div id="form_input_div2" > <textarea ref={r_cmt} onChange={e=> setcmt(e.currentTarget.value) } id="form_input2" type='text' placeholder="History" />  </div>

</div>

</div></div>
       
       
       
      <div id="p_save" >
        <div id="save" onClick={e=> { ifnot()}} >Submit</div></div>




{/*------------------------------------------------------------------------------------------*/}

  </div>

  )
}
