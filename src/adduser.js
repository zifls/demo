import React, {useState,useRef,useEffect} from 'react'
import Codegen from './Codegen.js';
import Ward  from './ward.js';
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
const [password, setpassword] = useState("")
const [contact, setcontact] = useState("")
const [position, setposition] = useState("")

const [module1, setmodule1] = useState("eee")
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


 const testtime = new Date()
 const time_f = new Intl.DateTimeFormat("en-us", { dateStyle:"full" })
 const tf2 = time_f.format(testtime)


const newuserx = {
    Province:Province,
    District:District,
    Cons:Cons,
    w:w,
    fullname:fullname,
    Contact:contact,
    email:email,
    status:"active",
    Password:password,
    role:position,
    module1:JSON.stringify(ule1.current.checked),
    module2:JSON.stringify(ule2.current.checked),
    module3:JSON.stringify(ule3.current.checked),
    module4:JSON.stringify(ule4.current.checked),
    module5:JSON.stringify(ule5.current.checked),
    module6:JSON.stringify(ule6.current.checked),
    module7:JSON.stringify(ule7.current.checked),
    module8:JSON.stringify(ule8.current.checked),
    module9:JSON.stringify(ule9.current.checked),
    module10:JSON.stringify(ule10.current.checked),
    module11:JSON.stringify(ule11.current.checked),
    module12:JSON.stringify(ule12.current.checked),
    module13:JSON.stringify(ule13.current.checked),
    module14:JSON.stringify(ule14.current.checked),
    module15:JSON.stringify(ule15.current.checked),
    module16:JSON.stringify(ule16.current.checked),
    module17:JSON.stringify(ule17.current.checked),
    module18:JSON.stringify(ule18.current.checked),
    module19:JSON.stringify(ule19.current.checked),
    module20:JSON.stringify(ule20.current.checked),
    module21:JSON.stringify(ule21.current.checked),
    module22:JSON.stringify(ule22.current.checked),
    id:Codegen()+Codegen(),
    module:"user"
   } 


  function _keyp(i) {
    if(i.key === "Enter" ){Validate()}
  }


function Validate() {

  if(fullname===""){i._msg("Please Enter Fullname"); }else
  if(contact===""){i._msg("Please Enter contact")}else
  if(email===""){i._msg("Please Enter email")}else
  if(password===""){i._msg("Please Enter password")}else
  if(position===""){i._msg("Please Select position")}else{chix()}

}

function chix() {
  if(position ==="P_ADMMIN"){       if(Province === ""){ i._msg("Please select Province")} else{ check_x() } }
  else if(position === "D_ADMMIN"){ if(District === ""){ i._msg("Please select District")} else{ check_x() } }
  else if(position === "C_ADMMIN"){ if(Cons === ""){ i._msg("Please select Constituency")} else{ check_x() } }
  else if(position === "W_ADMMIN"){ if(w === ""){ i._msg("Please select ward")} else{ check_x() } }
  else{check_x();i.setpopi(1)}
}

function check_x() {
  axios.post("https://zmdb.onrender.com/b/user/find",newuserx)
  .then(function (res){ if(JSON.stringify(res.data )=== "[]"){send()}else{i.setpopi(0);i._msg("User already exist")} })
  .catch(function (error) {  });
 } 

function send() {
  i.setpopi(1);
  axios.post("https://zmdb.onrender.com/user/add",newuserx)
  .then(function (res){ clearform();i.setpopi(0);i.getuser();i.setuserpop(1); sProvince("");sDistrict("");sCons("");setw("") })
  .catch(function (error) {  });
 } 
 


 function clearform() {
  setuserrole("")
  setfullname("")
  setemail("")
  setpassword("")
  setcontact("")
  setposition("")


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


 function runtrue() {
  ule1.current.checked = true
  ule2.current.checked = true
  ule3.current.checked = true
  ule4.current.checked = true
  ule5.current.checked = true
  ule6.current.checked = true
  ule7.current.checked = true
  ule8.current.checked = true
  ule9.current.checked = true
  ule10.current.checked = true
  ule11.current.checked = true
  ule12.current.checked = true
  ule13.current.checked = true
  ule14.current.checked = true
  ule15.current.checked = true
  ule16.current.checked = true
  ule17.current.checked = true
  ule18.current.checked = true
  ule19.current.checked = true
  ule20.current.checked = true
  ule21.current.checked = true
  ule22.current.checked = true
 }

 function uf(i){if(i===i){return("m_g")}else{return("m_g")}}
 function i1(i){if(position===i){
  return({display:"block"})}else{return({display:"none"})}}

 function i2(i){if(position==="P_ADMMIN"||position==="D_ADMMIN"||position==="C_ADMMIN"||position==="W_ADMMIN"){
  return({display:"none"})}else{return({display:"block"})}}

  function blockInvalidChar(event) {
    if (['e', 'E', '+', '-', '.'].includes(event.key)) {
        event.preventDefault();
    }
}

  return (
    <div>

    <div id="risk_table_fix4" >
      
    <div id="dual_form" >
            
            <div id="form_dyn" >
      <div id="div_sep" >
            <div id="inpthader1_b"  >Add New User</div>
            <div style={{height:"20px"}} ></div>
            <div id="line" ></div>
        <select  id="form_pulldownx" ref={r_position}  onChange={e=> setposition(e.currentTarget.value)} >
              <option value="" >Select Position</option>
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


    
            <div id="inpthader"  >Full Name</div>
            <div id="form_input_div" > <input ref={r_fillname} onKeyUp={e=> _keyp(e)} onChange={e=> setfullname(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader"  >Contact</div>
            <div id="form_input_div" > <input ref={r_contact} onKeyUp={e=> _keyp(e)} onKeyDown={e=> blockInvalidChar(e)}  onChange={e=> setcontact(e.currentTarget.value) } id="form_input" type='number' placeholder="" />  </div>
            <div id="inpthader"  >E-mail</div>
            <div id="form_input_div" > <input ref={r_email} onKeyUp={e=> _keyp(e)}  onChange={e=> setemail(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader"  >Password</div>
            <div id="form_input_div" > <input ref={r_password} onKeyUp={e=> _keyp(e)}  onChange={e=> setpassword(e.currentTarget.value) } id="form_input" type='password' placeholder="" />  </div>
     
     
            <div id="admilishia" style={i1("P_ADMMIN")} > <Prov ref_P={ref_P} pro={sProvince} k={clk} />  </div>
            <div id="admilishia" style={i1("D_ADMMIN")} > <Dist ref_D={ref_D} dist={sDistrict} k={clk} />  </div>
            <div id="admilishia" style={i1("C_ADMMIN")} > <Con ref_C={ref_C} con={sCons} k={clk} />  </div>
            <div id="admilishia" style={i1("W_ADMMIN")} > <Wad ref_W={ref_W} wa={setw} k={clk} />  </div>

 
     <div id="admilishia" style={i2()} > 
      <div style={{height:"10px"}} ></div>
            <div id="sall" onClick={e=> runtrue() } >Select all</div>
      <div style={{height:"10px"}} ></div>
      <div id="inpthader1_b"  >Animal Health Services</div>
           
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div  id="ch_option"> <input  ref={ule1} onChange={e=> setmodule1(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Vaccine production </div>
      <div  id="ch_option"> <input  ref={ule2} onChange={e=> setmodule2(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Animal health surveillance </div>
      <div  id="ch_option"> <input  ref={ule3} onChange={e=> setmodule3(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Aquatic animal health </div>
 
      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Livestock Development</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div  id="ch_option"> <input  ref={ule4} onChange={e=> setmodule4(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Livestock Population </div>
      <div  id="ch_option"> <input  ref={ule5} onChange={e=> setmodule5(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Stocking and restocking </div>
      <div  id="ch_option"> <input  ref={ule6} onChange={e=> setmodule6(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Milk production </div>
      <div  id="ch_option"> <input  ref={ule7} onChange={e=> setmodule7(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Livestock Nutrition </div>
      <div  id="ch_option"> <input  ref={ule8} onChange={e=> setmodule8(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Products and by- products </div>
      <div  id="ch_option"> <input  ref={ule9} onChange={e=> setmodule9(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Climate change </div>
      <div  id="ch_option"> <input  ref={ule10} onChange={e=> setmodule10(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Research </div>
      <div  id="ch_option"> <input  ref={ule11} onChange={e=> setmodule11(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Infrastructure</div>
      <div  id="ch_option"> <input  ref={ule12} onChange={e=> setmodule12(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Extension and advisory services</div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Fisheries & Aquaculture Dev</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>

      <div  id="ch_option"> <input  ref={ule13} onChange={e=> setmodule13(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Aquaculture </div>
      <div  id="ch_option"> <input  ref={ule14} onChange={e=> setmodule14(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Hatchery information </div>
      <div  id="ch_option"> <input  ref={ule15} onChange={e=> setmodule15(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Capture fisheries </div>
      <div  id="ch_option"> <input  ref={ule16} onChange={e=> setmodule16(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Kapenta catch returns</div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Fisheries & Livestock Mkt Serv</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>

      <div  id="ch_option"> <input  ref={ule17} onChange={e=> setmodule17(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Retail market data </div>
      <div  id="ch_option"> <input  ref={ule18} onChange={e=> setmodule18(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Human Nutrition </div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Human Resources</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div  id="ch_option"> <input  ref={ule19} onChange={e=> setmodule19(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Staffing </div>
            <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Assets</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>

      <div  id="ch_option"> <input  ref={ule20} onChange={e=> setmodule20(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Transport </div>
      <div  id="ch_option"> <input  ref={ule21} onChange={e=> setmodule21(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> Capital projects</div>
      <div style={{height:"20px"}} ></div>
      <div id="inpthader1_b"  >Feed Production Reports</div>
      <div id="line" ></div>
      <div style={{height:"20px"}} ></div>
      <div  id="ch_option"> <input  ref={ule22} onChange={e=> setmodule22(e.currentTarget.checked) } name="ftype" type='checkbox' placeholder="" /> stock feed production reporting </div>
      <div style={{height:"20px"}} ></div>
</div>  

      </div>
      
      <div id="p_save" >
            <div id="save" onClick={e=> Validate() } >Add</div></div>
    
      </div></div>
             
    </div>
    </div>
  )
}
