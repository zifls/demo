import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';



import Zsvg from './unisvg.jsx';
import arrow_m from './assets/arrowx.svg';
import loading from './assets/loading.svg';
import Ward  from './ward.js';

export default function Map(i) {
const [module, setmodule] = useState("")
const [Province, sProvince] = useState("")
const [District, sDistrict] = useState("")
const [Cons, sCons] = useState("")
const [w, setw] = useState("")


const modes = useRef("")
const mast = useRef("")

const clear_w = useRef("")
function clear_ward() { clear_w.current.click();sProvince("");sDistrict("");sCons("");setw("") }
 
  function ifnot() {
    if(module===""){i._msg("please select module")}else
    if(Province===""){i._msg("Please select Province")}else{ get_csv() }
  }
 
  function Gcode() {
    if(w != ""){return "/gw"}else
    if(Cons != ""){return "/gc"}else
    if(District != ""){return "/gd"}else
    if(Province != ""){return "/gp"}else{return "/gp"}
  }
  
  function Gdata() {
    if(w != ""){return {wardapproival:w}}else
    if(Cons != ""){return {constapproival:Cons}}else
    if(District != ""){return {distapproval:District} }else
    if(Province != ""){return {Provienceapproval:Province} }else{return {Provienceapproval:Province}}
  }
  
function grag_spfic() {
  axios.post("https://zmdb.onrender.com/"+module+Gcode(),Gdata())
  .then(function (res){  downloadCsv(module+".csv",jsonToCsv(res.data));  })
  .catch(function (error) {  });
 } 
 

 function get_csv() {
  if(District === "" ){ grag_spfic(Province,{District:District}) }
 }


const [zl, setzl] = useState(1)
const [sss, setsss] = useState("")
const [d_hov, setd_hov] = useState(0)
const [scr_h, setscr_h] = useState("")
const [scr_w, setscr_w] = useState("")
const [prvn, setprvn] = useState("")
const [zne, setzne] = useState("")
const [zne2, setzne2] = useState("")
const [zone, setzone] = useState("Zambia")

const [ind, setind] = useState(true)
const [wpls, setwpls] = useState(0)
const [popi, setpopi] = useState(0)

const [top, settop] = useState(0)
const [rht, setrht] = useState(0)
const [scroll_l, setscroll_l] = useState(0)
const [scroll_r, setscroll_r] = useState(0)
const [ans, setans] = useState("an_m1")
const [prvs, setprvs] = useState("prv")
const [disb, setdisb] = useState({display:"none"})



const [zls_DB, setzonels_DB] = useState([])
const [vac_DB, setvac_DB] = useState([])
const [vap_DB, setvap_DB] = useState([])
const [lvp_DB, setlvp_DB] = useState([])
const [avb_DB, setavb_DB] = useState([])
const [fpmt_DB, setfpmt_DB] = useState([])


const scr_hi = window.screen.height
const scr_wi = window.screen.width


 useEffect(() => { 
 setscr_h( document.documentElement.clientHeight+60 )
 setscr_w( document.documentElement.clientWidth-250  )
    }, [])

window.addEventListener('resize', function() {
 //setwinheight(document.documentElement.clientHeight);
 //setwinwidth(document.documentElement.clientWidth)
 setscr_h(document.documentElement.clientHeight+60)
 setscr_w(document.documentElement.clientWidth-250  )
 settop(0)
 setrht(0)
 setzl(1)
}, true);


const aH = 850
const aW = 1020

function lgx() { if(scr_h>scr_w){return(scr_w)}else{return(scr_h)} }

const run_sin = {
  height: "fit-content",
  width:lgx(),
  margin:"auto",
  top:top,
  bottom:"0px",
  left:"0px",
  right:rht,
} 




function skipchild(e) {
  if(e.nativeEvent) {
    e.nativeEvent.preventDefault();
    e.nativeEvent.stopPropagation();
 setscr_h( document.documentElement.clientHeight+60 )
 setscr_w( document.documentElement.clientWidth-250 )
 settop(0)
 setrht(0)
 setzl(1)
 setzone("Zambia")
  }else
  e.preventDefault();
  e.stopPropagation();
 setscr_h( document.documentElement.clientHeight+60 )
 setscr_w( document.documentElement.clientWidth-250 )
 settop(0)
 setrht(0)
 setzl(1)
 setzone("Zambia")
}

function rmi() {  }
 
  
function aspeR() {
  if(zl===1){ setzl(2); if(zl===1){ setscr_w(scr_w+900); setscr_h(scr_h+900); settop(700);} }
  if(zl===2){ if(zl===2){ setscr_w(scr_w+900); setscr_h(scr_h+900); settop(1200); } }
  }

function pv(i) { if(i===zne){return(i+"p")}else{return(i)} }
function pv2(x,i) { if(x===zne){return("anyname")}else{return(i)} }

function stv(i,z,x) {
  const element = document.getElementById("vvv");
  
  //i.scrollIntoView();
  //i.scrollIntoView(false);
  //i.scrollIntoView({ block: "end" });
  // element.scrollIntoView({ block: "center" })
  //element.scrollIntoView({ behavior: "smooth", block: "center", inline: "end" })
  //if(x===zl){setzone(z)}
  if(zl===x){setzone(z)}else{setzl(zl+1)}
 // if(zl<3){}
   setTimeout(() => {i.scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" }) }, 1000 ); 
}

function stv2(){}

 function _zon(i,x) { if(zl===1){
  grabzone_li(x);
  grabzone_va(x);
  grabzone_vp(x);
  grabzone_lp(x);
  grabzone_apb(x);
  grabzone_fpmt(x)
}else {
  if(i===2){
  grabprov_li(x);
  grabprov_va(x);
  grabprov_vp(x);
  grabprov_lp(x);
  grabprov_apb(x);
  grabprov_fpmt(x)}
}  }

function grabzone_li(i) {
  axios.post("https://zmdb.onrender.com/livestockpopulation/Province",{Provienceapproval:i})
  .then(function (res){  setzonels_DB(res.data)  })
  .catch(function (error) {  });
 } 
 
function grabzone_va(i) {
  axios.post("https://zmdb.onrender.com/vacineproduction/Province",{Provienceapproval:i})
  .then(function (res){  setvac_DB(res.data)  })
  .catch(function (error) {  });
 } 
function grabzone_vp(i) {
  axios.post("https://zmdb.onrender.com/vacineproduction/Province",{Provienceapproval:i})
  .then(function (res){  setvap_DB(res.data)  })
  .catch(function (error) {  });
 } 
function grabzone_lp(i) {
  axios.post("https://zmdb.onrender.com/probypro/Province",{Provienceapproval:i})
  .then(function (res){  setlvp_DB(res.data)  })
  .catch(function (error) {  });
 } 
function grabzone_apb(i) {
  axios.post("https://zmdb.onrender.com/retailmarketdata/Province",{Provienceapproval:i})
  .then(function (res){  setavb_DB(res.data)  })
  .catch(function (error) {  });
 } 
function grabzone_fpmt(i) {
  axios.post("https://zmdb.onrender.com/capturefishr/Province",{Provienceapproval:i})
  .then(function (res){  setfpmt_DB(res.data)  })
  .catch(function (error) {  });
 } 
 


 //-------------------------------------------------------------------------------


function grabprov_li(i) {
  axios.post("https://zmdb.onrender.com/livestockpopulation/District",{distapproval:i})
  .then(function (res){  setzonels_DB(res.data)  })
  .catch(function (error) {  });
 } 

function grabprov_va(i) {
  axios.post("https://zmdb.onrender.com/vacineproduction/District",{distapproval:i})
  .then(function (res){  setvac_DB(res.data)  })
  .catch(function (error) {  });
 }

function grabprov_vp(i) {
  axios.post("https://zmdb.onrender.com/vacineproduction/District",{distapproval:i})
  .then(function (res){  setvap_DB(res.data)  })
  .catch(function (error) {  });
 }

function grabprov_lp(i) {
  axios.post("https://zmdb.onrender.com/probypro/District",{distapproval:i})
  .then(function (res){  setlvp_DB(res.data)  })
  .catch(function (error) {  });
 } 

function grabprov_apb(i) {
  axios.post("https://zmdb.onrender.com/retailmarketdata/District",{distapproval:i})
  .then(function (res){  setavb_DB(res.data)  })
  .catch(function (error) {  });
 }

function grabprov_fpmt(i) {
  axios.post("https://zmdb.onrender.com/capturefishr/District",{distapproval:i})
  .then(function (res){  setfpmt_DB(res.data)  })
  .catch(function (error) {  });
 } 
 


function arc() { alert("wow") }
function rdsb() {
  setdisb({display:"none"})
  if(zl===1){   setTimeout(() => { setdisb({display:"block"}) }, 1);} }

function fil(i) {
  if(i===d_hov){return("orange")}else{return("none")}
}
function trasro() { if(ans==="an_m1"){setans("an_m2");setprvs("prv2")}else{setans("an_m1");setprvs("prv")}  }



const data = [
  { name: 'Item A', value: 10 },
  { name: 'Item B', value: 10 },
  { name: 'Item C', value: 10 }
];

function np(i) { if( JSON.stringify(parseInt(i)) === "null" ){return(0)}else{return(parseInt(i))} }

const sumOfValues = zls_DB.reduce((accumulator, currentValue) => {

  return accumulator + 
  (
 np(currentValue.Bulls)+
 np(currentValue.Milking)+
 np(currentValue.Steers)+
 np(currentValue.Heifers)+
 np(currentValue.Malecalves)+
 np(currentValue.Femalecalves)+
 np(currentValue.motality)+
 np(currentValue.Bullsx)+
 np(currentValue.Oxen)+
 np(currentValue.Cows)+
 np(currentValue.Steersx)+
 np(currentValue.Heifersx)+
 np(currentValue.Malecalvesx)+
 np(currentValue.Femalecalvesx)+
 np(currentValue.broilers)+
 np(currentValue.villchik)+
 np(currentValue.lay)+
 np(currentValue.guinef)+
 np(currentValue.turk)+
 np(currentValue.gees)+
 np(currentValue.duck)+
 np(currentValue.quauils)+
 np(currentValue.birdmata)+
 np(currentValue.goat1)+
 np(currentValue.goat2)+
 np(currentValue.goat3)+
 np(currentValue.goat4)+
 np(currentValue.goat5)+
 np(currentValue.goat6)+
 np(currentValue.goat7)+
 np(currentValue.goat8)+
 np(currentValue.goat9)+
 np(currentValue.goat10)+
 np(currentValue.goat11)+
 np(currentValue.goat12)+
 np(currentValue.goatbreed1)+
 np(currentValue.goatbreed2)+
 np(currentValue.goatbreed3)+
 np(currentValue.goatbreed4)+
 np(currentValue.goatbreed5)+
 np(currentValue.goatbreed6)+
 np(currentValue.goatbreed7)+
 np(currentValue.goatbreed8)+
 np(currentValue.goatbreed9)+
 np(currentValue.goatbreed10)+
 np(currentValue.goatbreed11)+
 np(currentValue.goatbreed12)+
 np(currentValue.goatgender1)+
 np(currentValue.goatgender2)+
 np(currentValue.goatgender3)+
 np(currentValue.goatgender4)+
 np(currentValue.goatgender5)+
 np(currentValue.goatgender6)+
 np(currentValue.goatgender7)+
 np(currentValue.goatgender8)+
 np(currentValue.goatgender9)+
 np(currentValue.goatgender10)+
 np(currentValue.goatgender11)+
 np(currentValue.goatgender12)+
 np(currentValue.pigt1)+
 np(currentValue.pigt2)+
 np(currentValue.pigt3)+
 np(currentValue.pigt4)+
 np(currentValue.pigt5)+
 np(currentValue.pigt6)+
 np(currentValue.pigt7)+
 np(currentValue.pigt8)+
 np(currentValue.pigt9)+
 np(currentValue.pigt10)+
 np(currentValue.pigt11)+
 np(currentValue.pigt12)+
 np(currentValue.pigtgender1)+
 np(currentValue.pigtgender2)+
 np(currentValue.pigtgender3)+
 np(currentValue.pigtgender4)+
 np(currentValue.pigtgender5)+
 np(currentValue.pigtgender6)+
 np(currentValue.pigtgender7)+
 np(currentValue.pigtgender8)+
 np(currentValue.pigtgender9)+
 np(currentValue.pigtgender10)+
 np(currentValue.pigtgender11)+
 np(currentValue.pigtgender12)+
 np(currentValue.pigtbreed1)+
 np(currentValue.pigtbreed2)+
 np(currentValue.pigtbreed3)+
 np(currentValue.pigtbreed4)+
 np(currentValue.pigtbreed5)+
 np(currentValue.pigtbreed6)+
 np(currentValue.pigtbreed7)+
 np(currentValue.pigtbreed8)+
 np(currentValue.pigtbreed9)+
 np(currentValue.pigtbreed10)+
 np(currentValue.pigtbreed11)+
 np(currentValue.pigtbreed12)+
 np(currentValue.goatmota)+
 np(currentValue.pigmota)
);
}, 0); //
  
const soVacc = vac_DB.reduce((accumulator, currentValue) => {
  return accumulator + (np(currentValue.Numberofvaccines));
}, 0); //

const soVacp = vap_DB.reduce((accumulator, currentValue) => {
  return accumulator + (np(currentValue.Numberofvaccinesp));
}, 0); //

const soLvp = lvp_DB.reduce((accumulator, currentValue) => {
  return accumulator + (np(currentValue.Noas));
}, 0); //

const soLbp = lvp_DB.reduce((accumulator, currentValue) => {
  return accumulator + (np(currentValue.Numbersold));
}, 0); //

const ap50k = avb_DB.reduce((accumulator, currentValue) => {
  return accumulator + (np(currentValue.p62));
}, 0); //

const app50k = avb_DB.reduce((accumulator, currentValue) => {
  return accumulator + (np(currentValue.p83));
}, 0); //

const appdf = avb_DB.reduce((accumulator, currentValue) => {
  return accumulator + (np(currentValue.p42));
}, 0); //
const appfr = avb_DB.reduce((accumulator, currentValue) => {
  return accumulator + (np(currentValue.p41));
}, 0); //

const fpmt = fpmt_DB.reduce((accumulator, currentValue) => {
  return accumulator + (np(fls(currentValue.qq))+np(fls(currentValue.q1))+np(fls(currentValue.q2))+np(fls(currentValue.q3)));
}, 0); //


const ap50k_L = avb_DB.map(i => i.p62)
const app50k_L = avb_DB.map(i => i.p83)
const appdf_L = avb_DB.map(i => i.p42)
const appfr_L = avb_DB.map(i => i.p41)

function fls(i){ if(i.substring(i.length,i.length-2)==="mt"){return(i)}else{return("")} }

const [scr, sescr] = useState(1)

function run_scr(i) { if(scr==i){return({display:"block"})}else{return({display:"block"})} }



const quizData = [
    {
        "number": 1,
        "question": "Which of the following is the brain of the computer?",
        "options": {
            "A": "Monitor",
            "B": "Keyboard",
            "C": "Central Processing Unit (CPU)",
            "D": "Hard Drive"
        },
        "answer": "C",
        "explanation": "The CPU processes all instructions and is known as the \"brain\" of the computer."
    },
    {
        "number": 2,
        "question": "What is the full meaning of ‘HTML’?",
        "options": {
            "A": "HyperText Management Language",
            "B": "HyperText Marking Language",
            "C": "HighText Machine Language",
            "D": "HyperText Markup Language"
        },
        "answer": "D",
        "explanation": "HTML stands for HyperText Markup Language, used for creating web pages."
    },
    {
        "number": 3,
        "question": "Which of the following stores data permanently?",
        "options": {
            "A": "RAM",
            "B": "ROM",
            "C": "Hard Disk",
            "D": "Cache"
        },
        "answer": "C",
        "explanation": "The Hard Disk provides long-term storage for files and software."
    }
];



function jsonToCsv(data) {
    if (!data || data.length === 0) {
        return "";
    }

    const firstItem = data[0];
    let headers = [];
    // headerMap tracks how to extract the value for a given header name
    const headerMap = {}; 

    // 1. Dynamic Header Generation and Mapping
    for (const key of Object.keys(firstItem)) {
        // Check if the property is the nested 'options' object
        if (key === 'options' && typeof firstItem[key] === 'object' && firstItem[key] !== null) {
            // Flatten nested options: e.g., options.A becomes 'Option A'
            const optionKeys = Object.keys(firstItem[key]).sort(); // Sort keys (A, B, C, D) for consistent order
            
            optionKeys.forEach(optionKey => {
                const headerName = `Option ${optionKey}`;
                headers.push(headerName);
                // Map: headerName -> { key: 'options', nestedKey: 'A' }
                headerMap[headerName] = { key: key, nestedKey: optionKey };
            });
        } else if (firstItem.hasOwnProperty(key)) {
            // Standard top-level key: e.g., 'number' becomes 'Number'
            const headerName = key.charAt(0).toUpperCase() + key.slice(1);
            headers.push(headerName);
            // Map: headerName -> { key: 'number' }
            headerMap[headerName] = { key: key };
        }
    }

    // 2. Escape function for CSV values
    const escapeCsvValue = (value) => {
        if (value === null || value === undefined) {
            return "";
        }
        // Convert to string and handle escaping quotes and commas
        let str = String(value).replace(/"/g, '""');
        if (str.includes(',') || str.includes('\n') || str.includes('"')) {
            return `"${str}"`;
        }
        return str;
    };

    // Start CSV content with dynamically generated headers
    let csvContent = headers.map(escapeCsvValue).join(',') + '\n';

    // 3. Process each object in the data array using the header map
    data.forEach(item => {
        const row = [];
        
        // Iterate through the generated headers to extract data in the correct, mapped order
        headers.forEach(header => {
            const map = headerMap[header];
            let value;

            if (map.nestedKey) {
                // Extract nested data (e.g., item.options.A)
                value = item[map.key]?.[map.nestedKey] || "";
            } else {
                // Extract top-level data (e.g., item.number)
                value = item[map.key] || "";
            }

            row.push(value);
        });

        // 4. Format the row and append to the CSV content
        csvContent += row.map(escapeCsvValue).join(',') + '\n';
    });

    return csvContent;
}

function downloadCsv(filename, data) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(data));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}


// function skipchild(e) {
//  if(e.nativeEvent) {
//    e.nativeEvent.preventDefault();
//    e.nativeEvent.stopPropagation();
//  }else
//  e.preventDefault();
//  e.stopPropagation();
//}

function _popi(i) {if(popi==i){return({display:'block'})}else{return({display:'none'})}}
function _module(i) {if(module === ""){return({display:'none'})}else{return({display:'block'})}}




    return (
    <div id="map" >

        <div id="back_blur2" style={_popi(1)} onClick={e=> {setpopi(0)}} >
                <div id="pop"  >
                <div id="selector" onClick={e=> skipchild(e)}  style={{fontSize:"14px"}} >
                  
                  <div>
                    <select  id="form_pulldownx" ref={modes} onChange={e=> setmodule(e.currentTarget.value) }  >
                      <option value="" >Select Module</option>
                      <option value="vacineproduction" >Vaccine production</option>
                      <option value="animalhealth" >Animal health surveillance</option>
                      <option value="null" >Aquatic animal health</option>
                      <option value="livestockpopulation" >Livestock Population</option>
                      <option value="stockingandrestocking" >Stocking and restocking</option>
                      <option value="milkproduction" >Milk production</option>
                      <option value="livestockutrition" >Livestock Nutrition</option>
                      <option value="probypro" >Products and by- products</option>
                      <option value="climatechange" >Climate change</option>
                      <option value="researchconducted" >Research</option>
                      <option value="infrastructure" >Infrastructure</option>
                      <option value="extensionandadvisory" >Extension and advisory services</option>
                      <option value="aquaculturedata" >Aquaculture</option>
                      <option value="hatcheryinfo" >Hatchery information</option>
                      <option value="capturefishr" >Capture fisheries</option>
                      <option value="kapentacatch" >Kapenta catch returns</option>
                      <option value="retailmarketdata" >Retail market data</option>
                      <option value="humannutrition" >Human Nutrition</option>
                      <option value="staffing" >Staffing</option>
                      <option value="transport" >Transport</option>
                      <option value="capitalprojects" >Capital projects</option>
                      <option value="feedproductionreport" >stock feed production reporting</option>
                      </select ></div>
              
              <div style={_module()} >
                 <Ward wa={setw} con={sCons} dist={sDistrict} pro={sProvince} clear_w={clear_w} />
              </div>
              
                  
                    <div style={{height:"10px"}} ></div>
                    <div id="sub-btt" onClick={e=> grag_spfic() } style={{marginBottom:"20px"}}  >Download</div>

                </div></div>
        </div>




<div id="ttt" >
</div> 
    <div style={{display:"none"}} >Z:::{zl}</div>
    <div style={{display:"none"}} >h:::{scr_h}</div>
    <div style={{display:"none"}} >w:::{scr_w}</div>
     <div id="wp1" style={run_sin} >
      <Zsvg fil={fil} arc={arc} aspeR={aspeR} rmi={rmi} skipchild={skipchild} stv={stv} setprvn={setprvn} rdsb={rdsb} _zon={_zon} setzne={setzne} setzne2={setzne2} pv={pv} pv2={pv2}  /> </div>
     <div id={prvs} >
      <div id={ans} onClick={e=> trasro()} ><img id="img" alt="img" src={arrow_m} /></div> <div id="zone" >{zone}</div>
<div id="adt" >Livestock Population:   </div>  <div id="itp" >{sumOfValues}</div>
<div id="adt" >Number of vaccines produced:   </div>  <div id="itp" >{soVacc}</div>
<div id="adt" >Number of vaccines procured:   </div>  <div id="itp" >{soVacp}</div>
<div id="adt" >Livestock products:   </div>  <div id="itp" >{soLvp}</div>
<div id="adt" >Livestock by-products :   </div>  <div id="itp" >{soLbp}</div>
<div id="adt" >Avg prices per 50kg bag of broiler feeds:   </div>  <div id="itp" >{np(ap50k/ap50k_L.length)}</div>
<div id="adt" >Avg prices per 50kg bag of pig feed by type:   </div>  <div id="itp" >{np(app50k/app50k_L.length)}</div>
<div id="adt" >Capture Fish production in metric tonnes:   </div>  <div id="itp" >{fpmt}</div>
<div id="adt" >Aquaculture Fish production in metric tonnes:   </div>  <div id="itp" >N/A</div>
<div id="adt" >Average price of fish Dry,:   </div>  <div id="itp" >{np(appdf/appdf_L.length)}</div>
<div id="adt" >Average price of fish Fresh:   </div>  <div id="itp" >{np(appfr/appfr_L.length)}</div>
<button id="view_data" onClick={e=> {i.setsub_scr(50);i.grab_all();i.setm_scr(1)}} > View Data</button>
<button id="prv_btt" onClick={e=> {/* downloadCsv("quiz_questions.csv",jsonToCsv(quizData)) */ setpopi(1)   }} > Download Csv</button>

      </div>
      <div id="provi" style={disb} >{prvn}</div>



    </div>    
  )


}
