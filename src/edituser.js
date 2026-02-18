import React, {useState,useRef,useEffect} from 'react'
import Codegen from './Codegen.js';
import axios from 'axios';

import Prov  from './w_prov.js';
import Dist  from './w_dist.js';
import Con  from './w_const.js';
import Wad  from './w_ward.js';



export default function Newuser(i) {
  
const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")
function clk(i) {  i() }

const [userrole, setuserrole] = useState("")
const [fullname, setfullname] = useState("")
const [email, setemail] = useState("")
const [Password, setpassword] = useState("")
const [Contact, setcontact] = useState("")
const [role, setposition] = useState("")



const [module1, setmodule1] = useState("")
const [module2, setmodule2] = useState("")
const [module3, setmodule3] = useState("")
const [module4, setmodule4] = useState("")
const [module5, setmodule5] = useState("")
const [module6, setmodule6] = useState("")
const [module7, setmodule7] = useState("")
const [module8, setmodule8] = useState("")
const [module9, setmodule9] = useState("")
const [module10, setmodule10] = useState("")
const [module11, setmodule11] = useState("")
const [module12, setmodule12] = useState("")
const [module13, setmodule13] = useState("")
const [module14, setmodule14] = useState("")
const [module15, setmodule15] = useState("")
const [module16, setmodule16] = useState("")
const [module17, setmodule17] = useState("")
const [module18, setmodule18] = useState("")
const [module19, setmodule19] = useState("")
const [module20, setmodule20] = useState("")
const [module21, setmodule21] = useState("")
const [module22, setmodule22] = useState("")

 const ule1 = useRef("")
 const ule2 = useRef("")
 const ule3 = useRef("")
 const ule4 = useRef("")
 const ule5 = useRef("")
 const ule6 = useRef("")
 const ule7 = useRef("")
 const ule8 = useRef("")
 const ule9 = useRef("")
 const ule10 = useRef("")
 const ule11 = useRef("")
 const ule12 = useRef("")
 const ule13 = useRef("")
 const ule14 = useRef("")
 const ule15 = useRef("")
 const ule16 = useRef("")
 const ule17 = useRef("")
 const ule18 = useRef("")
 const ule19 = useRef("")
 const ule20 = useRef("")
 const ule21 = useRef("")
 const ule22 = useRef("")
 
 const ref_P = useRef("")
 const ref_D = useRef("")
 const ref_C = useRef("")
 const ref_W = useRef("")

const r_fillname = useRef("")
const r_contact = useRef("")
const r_email = useRef("")
const r_password = useRef("")
const r_position = useRef("")



const newuserx = {
    Province:Province,
    District:District,
    Cons:Cons,
    w:w,
    fullname:_dtemp(fullname,i.tuData.fullname),
    Contact:_dtemp(Contact,i.tuData.Contact),
    email:_dtemp(email,i.tuData.email),
    Password:_dtemp(Password,i.tuData.Password),
    role:_dtemp(role,i.tuData.role),
    status: "active",
    module1:module1,
    module2:module2,
    module3:module3,
    module4:module4,
    module5:module5,
    module6:module6,
    module7:module7,
    module8:module8,
    module9:module9,
    module10:module10,
    module11:module11,
    module12:module12,
    module13:module13,
    module14:module14,
    module15:module15,
    module16:module16,
    module17:module17,
    module18:module18,
    module19:module19,
    module20:module20,
    module21:module21,
    module22:module22,
    id:i.tuData.id,
    _id:i.tuData._id
   } 


  function _keyp(i) {
    if(i.key === "Enter" ){send()}
  }


   
function send() {
  axios.post("https://zmdb.onrender.com/user/up",newuserx)
  .then(function (res){ clearform();i.getuser();i.setuserpop(1) })
  .catch(function (error) {  });
 } 
 


 function clearform() {
  setuserrole("")
  setfullname("")
  setemail("")
  setpassword("")
  setcontact("")
  setposition("")
  setmodule1("")
  setmodule2("")
  setmodule3("")
  setmodule4("")
  setmodule5("")
  setmodule6("")
  setmodule7("")
  setmodule8("")
  setmodule9("")
  setmodule10("")
  setmodule11("")
  setmodule12("")
  setmodule13("")
  setmodule14("")
  setmodule15("")
  setmodule16("")
  setmodule17("")
  setmodule18("")
  setmodule19("")
  setmodule20("")
  setmodule21("")
  setmodule22("")
  
  setposition("")

  ref_P.current.value = ""
  ref_D.current.value = ""
  ref_C.current.value = ""
  ref_W.current.value = ""
  r_fillname.current.value = ""
  r_contact.current.value = ""
  r_email.current.value = ""
  r_password.current.value = ""
  r_position.current.value=""
  ule1.current.checked = false
  ule2.current.checked = false
  ule3.current.checked = false
  ule4.current.checked = false
  ule5.current.checked = false
  ule6.current.checked = false
  ule7.current.checked = false
  ule8.current.checked = false
  ule9.current.checked = false
  ule10.current.checked = false
  ule11.current.checked = false
  ule12.current.checked = false
  ule13.current.checked = false
  ule14.current.checked = false
  ule15.current.checked = false
  ule16.current.checked = false
  ule17.current.checked = false
  ule18.current.checked = false
  ule19.current.checked = false
  ule20.current.checked = false
  ule21.current.checked = false
  ule22.current.checked = false
 }

const tmd1 = i.tuData.module1
const tmd2 = i.tuData.module2
const tmd3 = i.tuData.module3
const tmd4 = i.tuData.module4
const tmd5 = i.tuData.module5
const tmd6 = i.tuData.module6
const tmd7 = i.tuData.module7
const tmd8 = i.tuData.module8
const tmd9 = i.tuData.module9
const tmd10 = i.tuData.module10
const tmd11 = i.tuData.module11
const tmd12 = i.tuData.module12
const tmd13 = i.tuData.module13
const tmd14 = i.tuData.module14
const tmd15 = i.tuData.module15
const tmd16 = i.tuData.module16
const tmd17 = i.tuData.module17
const tmd18 = i.tuData.module18
const tmd19 = i.tuData.module19
const tmd20 = i.tuData.module20
const tmd21 = i.tuData.module21
const tmd22 = i.tuData.module22


 function _dtemp(i,x) { if(i===""){return(x)}else{return(i)} }

 
 function uf(i){if(i==="true"){return("m_g")}else{return("m_r")}}

 function i1(i){if(role===i){
  return({display:"block"})}else{return({display:"none"})}}
 

 function i2(i){if(role==="P_ADMMIN"||role==="D_ADMMIN"||role==="C_ADMMIN"||role==="W_ADMMIN"){
  return({display:"none"})}else{return({display:"block"})}}

 return (
  <div>
      
  <div id="risk_table_fix4" >
    
  <div id="dual_form" >
          
          <div id="form_dyn" >
    <div id="div_sep" >
          <div id="inpthader1_b"  > Edit User</div>
          <div style={{height:"20px"}} ></div>
          <div id="line" ></div>
  
      <select  id="form_pulldownx" ref={r_position}  onChange={e=> setposition(e.currentTarget.value)} >
            <option value="" >Change Position</option>
            <option value="Aquaculturalist" >Aquaculturalist</option>
            <option value="District Fisheries and Livestock Cordinator" >District Fisheries and Livestock Cordinator</option>
            <option value="LPEO" >LPEO</option>
            <option value="SENIOR LIVESTOCK OFFICER" >SENIOR LIVESTOCK OFFICER</option>
            <option value="SENIOR LIVESTOCK OFFICER PRODUCTION" >SENIOR LIVESTOCK OFFICER PRODUCTION</option>
            <option value="SENIOR VETERINARY OFFICER" >SENIOR VETERINARY OFFICER</option>
            <option value="SENIOR VETERINARY TECHNICIAN" >SENIOR VETERINARY TECHNICIAN</option>
            <option value="LIVESTOCK OFFICER" >LIVESTOCK OFFICER</option>
            <option value="LIVESTOCK ASSISITANT" >LIVESTOCK ASSISITANT</option>
            <option value="LIVESTOCK TECHNICIAN" >LIVESTOCK TECHNICIAN</option>
            <option value="LIVESTOCK PRODUCTION AND EXTENSION OFFICER" >LIVESTOCK PRODUCTION AND EXTENSION OFFICER</option>
            <option value="LIVESTOCK RESEARCH TECHNICIAN" >LIVESTOCK RESEARCH TECHNICIAN</option>
            <option value="FISHERIES AND LIVESTOCK MARKETING AND DEVELOPMENT OFFICER" >FISHERIES AND LIVESTOCK MARKETING AND DEVELOPMENT OFFICER</option>
            <option value="DISTRICT FISHERIES & LIVESTOCK MARKETING DEVELOPMENT OFFICER" >DISTRICT FISHERIES & LIVESTOCK MARKETING DEVELOPMENT OFFICER</option>
            <option value="DISTRICT VETERINARY OFFICER" >DISTRICT VETERINARY OFFICER</option>
            <option value="PRINCIPAL LIVESTOCK RESEARCH TECHNICIAN" >PRINCIPAL LIVESTOCK RESEARCH TECHNICIAN</option>
            <option value="PRINCIPAL FISHERIES OFFICER" >PRINCIPAL FISHERIES OFFICER</option>
            <option value="PROVINCIAL LIVESTOCK&FISHERIES MRKT OFFICER" >PROVINCIAL LIVESTOCK&FISHERIES MRKT OFFICER</option>
            <option value="SENIOR TECHNICAL RESEARCH ASSISTANT" >SENIOR TECHNICAL RESEARCH ASSISTANT</option>
            <option value="MARKETING OFFICER" >MARKETING OFFICER</option>
            <option value="VETERINARY ASSISTANT" >VETERINARY ASSISTANT</option>
            <option value="TSETSE CONTROL ASSISTANT" >TSETSE CONTROL ASSISTANT</option>
            <option value="TSETSE CONTROL  BIOLOGIST" >TSETSE CONTROL  BIOLOGIST</option>
            <option value="ASSISTANT LAB TECHNICIAN" >ASSISTANT LAB TECHNICIAN</option>
            <option value="FISHERIES ASSISTANT" >FISHERIES ASSISTANT</option>
            <option value="FISHERIES TECHNICAL OFFICER" >FISHERIES TECHNICAL OFFICER</option>
            <option value="FISHERIES AND LIVESTOCK COORDINATOR" >FISHERIES AND LIVESTOCK COORDINATOR</option>
            <option value="FISHERIES RESEARCH OFFICER" >FISHERIES RESEARCH OFFICER</option>
            <option value="ASSISTANT FISHERIES TECHNICIAN" >ASSISTANT FISHERIES TECHNICIAN</option>
            <option value="ASSISTANT AQUACULTURE TECHNICIAN" >ASSISTANT AQUACULTURE TECHNICIAN</option>
            <option value="AQUACULTURE  TECHINICIAN" >AQUACULTURE  TECHINICIAN</option>
            <option value="SENIOR AQUACULTURE RESEARCH OFFICER" >SENIOR AQUACULTURE RESEARCH OFFICER</option>
            <option value="AQUACULTURE RESEARCH OFFICER" >AQUACULTURE RESEARCH OFFICER</option>
            <option value="AQUACULTURE TECHNOLOGIST" >AQUACULTURE TECHNOLOGIST</option>
            <option value="POND OPERATOR" >POND OPERATOR</option>
            <option value="COXSWAIN" >COXSWAIN</option>
            <option value="PRINCIPAL AQUACULTURIST" >PRINCIPAL AQUACULTURIST</option>
            <option value="" >-----------------------</option>
            <option value="P_ADMMIN" >PROVIENCIAL ADMIN</option>
            <option value="D_ADMMIN" >DISTRICT ADMIN</option>
            <option value="C_ADMMIN" >CONSTITUENCY ADMIN</option>
            <option value="W_ADMMIN" >WARD ADMIN</option>
            </select >
  
       <div id="admilishia" style={i1("P_ADMMIN")} > <Prov ref_P={ref_P} pro={sProvince} k={clk} />  </div>
       <div id="admilishia" style={i1("D_ADMMIN")} > <Dist ref_D={ref_D} dist={sDistrict} k={clk} />  </div>
       <div id="admilishia" style={i1("C_ADMMIN")} > <Con ref_C={ref_C} con={sCons} k={clk} />  </div>
       <div id="admilishia" style={i1("W_ADMMIN")} > <Wad ref_W={ref_W} wa={setw} k={clk} />  </div>
  
          <div id="inpthader"  >Full Name</div>
          <div id="form_input_div" > <input ref={r_fillname} onKeyUp={e=> _keyp(e)} onChange={e=> setfullname(e.currentTarget.value) } id="form_input" type='text' placeholder={i.tuData.fullname} />  </div>
          <div id="inpthader"  >Contact</div>
          <div id="form_input_div" > <input ref={r_contact} onKeyUp={e=> _keyp(e)}  onChange={e=> setcontact(e.currentTarget.value) } id="form_input" type='text' placeholder={i.tuData.Contact} />  </div>
          <div id="inpthader"  >E-mail</div>
          <div id="form_input_div" > <input ref={r_email} onKeyUp={e=> _keyp(e)}  onChange={e=> setemail(e.currentTarget.value) } id="form_input" type='text' placeholder={i.tuData.email} />  </div>
          <div id="inpthader"  >Password</div>
          <div id="form_input_div" > <input ref={r_password} onKeyUp={e=> _keyp(e)}  onChange={e=> setpassword(e.currentTarget.value) } id="form_input" type='Password' placeholder={i.tuData.Password} />  </div>


     <div id="admilishia" style={i2()} >
      <div id="inpthader1_b"  >Animal Health Services</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>

      <div  id="ch_option"> <div id={uf(tmd1)}></div><input  ref={ule1} onChange={e=> setmodule1(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Vaccine production </div>
      <div  id="ch_option"> <div id={uf(tmd2)}></div><input  ref={ule2} onChange={e=> setmodule2(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Animal health surveillance </div>
      <div  id="ch_option"> <div id={uf(tmd3)}></div><input  ref={ule3} onChange={e=> setmodule3(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Aquatic animal health </div>

      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Livestock Developmen</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div  id="ch_option"> <div id={uf(tmd4)}></div><input  ref={ule4} onChange={e=> setmodule4(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Livestock Population </div>
      <div  id="ch_option"> <div id={uf(tmd5)}></div><input  ref={ule5} onChange={e=> setmodule5(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Stocking and restocking </div>
      <div  id="ch_option"> <div id={uf(tmd6)}></div><input  ref={ule6} onChange={e=> setmodule6(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Milk production </div>
      <div  id="ch_option"> <div id={uf(tmd7)}></div><input  ref={ule7} onChange={e=> setmodule7(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Livestock Nutrition </div>
      <div  id="ch_option"> <div id={uf(tmd8)}></div><input  ref={ule8} onChange={e=> setmodule8(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Products and by- products </div>
      <div  id="ch_option"> <div id={uf(tmd9)}></div><input  ref={ule9} onChange={e=> setmodule9(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Climate change </div>
      <div  id="ch_option"> <div id={uf(tmd10)}></div><input  ref={ule10} onChange={e=> setmodule10(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Research </div>
      <div  id="ch_option"> <div id={uf(tmd11)}></div><input  ref={ule11} onChange={e=> setmodule11(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Infrastructure</div>
      <div  id="ch_option"> <div id={uf(tmd12)}></div><input  ref={ule12} onChange={e=> setmodule12(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Extension and advisory services</div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Fisheries & Aquaculture Dev</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>

      <div  id="ch_option"> <div id={uf(tmd13)}></div><input  ref={ule13} onChange={e=> setmodule13(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Aquaculture </div>
      <div  id="ch_option"> <div id={uf(tmd14)}></div><input  ref={ule14} onChange={e=> setmodule14(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Hatchery information </div>
      <div  id="ch_option"> <div id={uf(tmd15)}></div><input  ref={ule15} onChange={e=> setmodule15(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Capture fisheries </div>
      <div  id="ch_option"> <div id={uf(tmd16)}></div><input  ref={ule16} onChange={e=> setmodule16(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Kapenta catch returns</div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Fisheries & Livestock Mkt Serv</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>

      <div  id="ch_option"> <div id={uf(tmd17)}></div><input  ref={ule17} onChange={e=> setmodule17(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Retail market data </div>
      <div  id="ch_option"> <div id={uf(tmd18)}></div><input  ref={ule18} onChange={e=> setmodule18(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Human Nutrition </div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Human Resources</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div  id="ch_option"> <div id={uf(tmd19)}></div><input  ref={ule19} onChange={e=> setmodule19(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Staffing </div>
            <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Assets</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>

      <div  id="ch_option"> <div id={uf(tmd20)}></div><input  ref={ule20} onChange={e=> setmodule20(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Transport </div>
      <div  id="ch_option"> <div id={uf(tmd21)}></div><input  ref={ule21} onChange={e=> setmodule21(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Capital projects</div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Feed Production Reports</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div  id="ch_option"> <div id={uf(tmd22)}></div><input  ref={ule22} onChange={e=> setmodule22(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> stock feed production reporting </div>
      <div style={{height:"20px"}} ></div>

</div>
    </div>
    
    <div id="p_save" >
          <div id="save" onClick={e=> {send();i.setpopi(4)} } >Save</div></div>
  
    </div></div>
           
  </div>
  </div>
)
}
