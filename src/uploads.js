import React, {useState,useRef,useEffect} from 'react'
import loading from './assets/loading.svg';
import add_icon from './assets/add_icon.svg';
import search from './assets/search.svg';
import edit from './assets/edit.svg';
import menuv from './assets/menu-vertical.svg';
import block from './assets/block.svg';
import remove from './assets/remove.svg';
import backbt from './assets/back-button.svg';
import Newuser  from './adduser.js';
import Edituser  from './edituser.js';
import axios from 'axios';


export default function Report(i) {

const [screen, setscreen] = useState(1)
const [userpop, setuserpop] = useState(1)
const [userbtt, setuserbtt] = useState(0)
const [modst, setmodst] = useState(0)
const [sindex, setsindex] = useState("0")
const [popi, setpopi] = useState(0)
const [msg, setmsg] = useState(0)
const [tuData, settuData] = useState({})
const [userData, setuserData] = useState([])
const [post, setpost] = useState([])

const [Vaccin, setVaccin] = useState([])
const [Animal, setAnimal] = useState([])
const [Aquati, setAquati] = useState([])	
const [Livest, setLivest] = useState([])	
const [Stocki, setStocki] = useState([])
const [Milkpr, setMilkpr] = useState([])
const [Livesx, setLivesx] = useState([])
const [Produc, setProduc] = useState([])	
const [Climat, setClimat] = useState([])
const [Resear, setResear] = useState([])
const [Infras, setInfras] = useState([])
const [Extens, setExtens] = useState([])
const [Aquacu, setAquacu] = useState([])
const [Hatche, setHatche] = useState([])
const [Captur, setCaptur] = useState([])
const [Kapent, setKapent] = useState([])
const [Retail, setRetail] = useState([])
const [HumanN, setHumanN] = useState([])
const [Staffi, setStaffi] = useState([])
const [Transp, setTransp] = useState([])
const [Capita, setCapita] = useState([])
const [stockf, setstockf] = useState([])


const [Vaccineproduction, setVaccineproduction] = useState([])
const [Animalhealthsurveillance, setAnimalhealthsurveillance] = useState([])
const [Aquaticanimalhealth, setAquaticanimalhealth] = useState([])	
const [LivestockPopulation, setLivestockPopulation] = useState([])	
const [Stockingandrestocking, setStockingandrestocking] = useState([])
const [Milkproduction, setMilkproduction] = useState([])
const [LivestockNutrition, setLivestockNutrition] = useState([])
const [Productsbyproducts, setProductsbyproducts] = useState([])	
const [Climatechange, setClimatechange] = useState([])
const [Research, setResearch] = useState([])
const [Infrastructure, setInfrastructure] = useState([])
const [Extensionadvisory, setExtensionadvisory] = useState([])
const [Aquaculture, setAquaculture] = useState([])
const [Hatcheryinformation, setHatcheryinformation] = useState([])
const [Capturefisheries, setCapturefisheries] = useState([])
const [Kapentacatchreturns, setKapentacatchreturns] = useState([])
const [Retailmarketdata, setRetailmarketdata] = useState([])
const [HumanNutrition, setHumanNutrition] = useState([])
const [Staffing, setStaffing] = useState([])
const [Transport, setTransport] = useState([])
const [Capitalprojects, setCapitalprojects] = useState([])
const [stockfeed, setstockfeed] = useState([])



useEffect(() => { 
  }, [])

function _userpop(i){ if(userpop===i){return({display:"block"})}else{return({display:"none"})} }
function _userpop(i){ if(userpop===i){return({display:"block"})}else{return({display:"none"})} }
function _runuserbtt() { if(userbtt === 0 ){setuserbtt(1)}else{setuserbtt(0)}}
function _userMenu(i){ if(userbtt===1){return({display:"block"})}else{return({display:"none"})} }
function reme(i) { if(modst===i){setmodst(0)}else{setmodst(i)} }
function mod(i) {if(modst===i){return({display:'block'})}else{return({display:'none'})}}
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _msg(i) { setmsg(i); setpopi(2) }


function trc(i) {if(JSON.stringify(i)==="[]"){return("0")}else{return(i)} }


function Modulereport(i,x) {
  return(
   <tr id="hover_c" onClick={e=> i.setsub_scr(51)}>
     <td id="t1">{i}</td>
     <td id="t3"> {trc(x)}</td>
     <td id="t1"><div id="row_div" >
     <div id="table_icon" style={mod(1)} ><img id="img" alt="img" src={edit} /></div>
     <div id="table_icon" style={mod(2)}  ><img id="img" alt="img" src={block} /></div>
     <div id="table_icon" style={mod(3)}  ><img id="img" alt="img" src={remove} /></div>
      <div id="table_icon"  ><img id="img" alt="img" src={menuv} />
    
    <div id="set_menu_min" style={{display:"none"}} >
    <div style={{height:"5px"}} ></div>
    <div id="si_mini" ><div id="set_icon_mini" ><img id="img" alt="img" src={edit} /></div><div id="mini_set_name"  >Edit User</div></div>
    <div id="si_mini" ><div id="set_icon_mini" ><img id="img" alt="img" src={block} /></div><div id="mini_set_name"  >Suspend User</div></div>
    <div id="si_mini" ><div id="set_icon_mini" ><img id="img" alt="img" src={remove} /></div><div id="mini_set_name"  >Delete User</div></div>
    </div>
     </div></div>
     </td>
   </tr>
   )
}


   function g_len(i,b) {
    axios.post("https://zmdb.onrender.com/"+i+"/len")
    .then(function (res){ b(res.data)})
    .catch(function (error) {  });
   }
   


   function getuser() {
    axios.post("https://zmdb.onrender.com/user/")
    .then(function (res){ setuserData(res.data);setpopi(0) })
    .catch(function (error) {  });
   }

  return (
    <div>
          <div id="Overcover_centralizer2" style={_flashload(1)} >
            <div id="processing" >
              <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
              </div>
              </div>
              </div>
        
        
    
    
    
        <div style={_userpop(1)} >
    
    <div id="set10" >
    <div id="set_header" ><div id="set_head" > Livestock products </div><div id="set_controls" >
    <div id="set_icon" onClick={e=> setuserpop(2)} ><img id="img" alt="img" src={add_icon} /></div>
    <div id="set_icon" style={{display:"none"}} ><img id="img" alt="img" src={search} /></div>
    <div id="set_icon" onClick={e=>  {setuserpop(3);setuserbtt(0);}}  ><img id="img" alt="img" src={edit} /></div>
    <div id="set_icon" ><img id="img" alt="img" src={menuv} onClick={e=> _runuserbtt()} /></div>
    <div id="set_menu" style={_userMenu()} >
      <div style={{height:"5px"}} ></div>
    <div id="si_mini" onClick={e=> {setuserpop(2);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={add_icon} /></div><div id="mini_set_name"  >Add User</div></div>
    <div id="si_mini" onClick={e=>  {reme(1);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={edit} /></div><div id="mini_set_name"  >Edit User</div></div>
    <div id="si_mini" onClick={e=>  {reme(2);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={block} /></div><div id="mini_set_name"  >Suspend User</div></div>
    <div id="si_mini" onClick={e=>  {reme(3);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={remove} /></div><div id="mini_set_name"  >Delete User</div></div>
    </div>
     </div></div>
    
     <div id="set_head_base_line" ></div>
    
            <div id="Overcover_centralizer3" style={_flashload(1)} >
              <div id="processing" >
                <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
                </div>
                </div>
                </div>
    
     <div id="risk_table_fix" > 
       <table id="table" >
       <tr>
         <th id="th1"><span id="th_space" > </span> Module</th>
         <th id="th3"><span id="th_space" >|</span> Reports</th>
         <th id="th1"><span id="th_space" >|</span> </th>
       </tr>
       </table>
     </div>
    
    
    <div id="risk_table_fix" >
   <table id="table" >
 {post.map(i=> 
   <tr id="hover_c" onClick={e=> setsindex("0")}>
     <td id="t1">{i.role}{}</td>
     <td id="t3">{i.fullname}</td>
     <td id="t4">{i.email}</td>
     <td id="t5">{i.status}</td>
     <td id="t1"><div id="row_div" >
     <div id="table_icon" style={mod(1)} onClick={e=> {reme(1); setuserpop(3);settuData(i) }} ><img id="img" alt="img" src={edit} /></div>
     <div id="table_icon" style={mod(2)} onClick={e=> {reme(2); setuserpop(4) }} ><img id="img" alt="img" src={block} /></div>
     <div id="table_icon" style={mod(3)} onClick={e=> {reme(3); setuserpop(5) }} ><img id="img" alt="img" src={remove} /></div>
      <div id="table_icon" ><img id="img" alt="img" src={menuv} />
     

     </div></div>
     </td>
   </tr>
)}
   </table>
   </div>
    
         
    
    
     
    </div>
    </div>
    
    <div style={_userpop(2)} >
    <div id="set10" >
    <div id="set_header" ><div id="set_iconX" onClick={e=> setuserpop(1)} ><img id="img" alt="img" src={backbt} />
    </div><div id="set_head" > User Management </div><div id="set_controls" >
    
     </div></div>
    
     <div id="set_head_base_line" ></div>
    
            <div id="Overcover_centralizer3" style={_flashload(1)} >
              <div id="processing" >
                <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
                </div>
                </div>
                </div>
                
    <Newuser setpopi={setpopi} _msg={_msg} getuser={getuser} setuserpop={setuserpop} />
    </div>
    </div>
    
    
    
    <div style={_userpop(3)} >
    <div id="set10" >
    <div id="set_header" ><div id="set_iconX" onClick={e=> setuserpop(1)} ><img id="img" alt="img" src={backbt} />
    </div><div id="set_head" > User Management </div><div id="set_controls" >
    
     </div></div>
    
     <div id="set_head_base_line" ></div>
    
            <div id="Overcover_centralizer3" style={_flashload(1)} >
              <div id="processing" >
                <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
                </div>
                </div>
                </div>
                
    <Edituser setpopi={setpopi} getuser={getuser} tuData={tuData} setuserpop={setuserpop}  />
    
    </div>
    </div>
    
      </div>
  )
}
