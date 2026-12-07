import React, { useState } from "react";
import { toast } from "react-toastify";










export default function CcOeADVX_ray({ on_CC_OE_ADV_XRY }) {

  // ============================================
  //#info- The C/C setup System
  const [ccgraps, setccgraps] = useState(false);
  const [ccjsonData, setCcJsonData] = useState([]);
  const handleCcGraps = (e) => {
    setccgraps(e.target.checked);
  }
  // cc text input
  const [ccNotesData, setCcNotesData] = useState("");
  //cc graps 
  const [ccRT, setCcRT] = useState(false);
  const [ccLT, setCcLT] = useState(false);
  const [ccRB, setCcRB] = useState(false);
  const [ccLB, setCcLB] = useState(false);
  const cCGrapa = {
    RT: ccRT,
    LT: ccLT,
    RB: ccRB,
    LB: ccLB
  }
  // create C/C json
  const cC_Data = {
    notes: ccjsonData,
    graphOn: ccgraps,
    graph: cCGrapa
  }

  // loop try function data in json

  const handelJsonCC = () => {
    const newCcNoteData = ccNotesData;
    if (ccNotesData) {
      setCcJsonData(prev => [...prev, newCcNoteData]);
      setCcNotesData("");
    } else {
      toast.error("invalid Data!....")
    }
  }

  // C/C data export vareable (cC_Data)
  //==========================================


  //===========================================
  //#info- The O/E setup System
  const [oeGrapsSetup, setOEGrapsSetup] = useState(false);
  const [oeJsonData, setOeJsonData] = useState([]);
  //  O/E Inputs
  const [oeNotesData, setOeData] = useState("");
  // O/E Graps 
  const [oeLT, setOeLT] = useState("");
  const [oeRT, setOeRT] = useState("");
  const [oeLB, setOeLB] = useState("");
  const [oeRB, setOeRB] = useState("");
  const oeGraph = {
    LT: oeLT,
    RT: oeRT,
    LB: oeLB,
    LR: oeRB
  }
  // create O/E json
  const oE_Data = {
    notes: oeJsonData,
    graphOn: oeGrapsSetup,
    graph: oeGraph
  }

  // loop try function data in json

  const handelOeGobalCreate = () => {
    if (oeNotesData) {
      setOeJsonData(prev => [...prev, oeNotesData]);
      setOeData("");
    } else {
      toast.error("invalid Data!");
    }
  }

  // O/E data export vareable (oE_Data)
  // =========================================

  // =========================================
  // #info- The AVD setup system
  const [avdGraphSetup, setAvdGraphSetup] = useState(false);
  const [advJsonData, setAdvJsonData] = useState([]);
  // AVD inputs Setup
  const [avdNotes, setAvdNotes] = useState("");
  // AVD Graph Setup
  const [avdLT, setAvdLT] = useState("");
  const [avdRT, setAvdRT] = useState("");
  const [avdLB, setAvdLB] = useState("");
  const [avdRB, setAvdRB] = useState("");
  const avdGraph = {
    LT: avdLT,
    RT: avdRT,
    LB: avdLB,
    LR: avdRB
  }
  const avd_Data = {
    notes: advJsonData,
    graphOn: avdGraphSetup,
    graph: avdGraph
  }
  // loop try function data in json

  const handelAdvJsonData = () => {
    if (avdNotes) {
      setAdvJsonData(prev => [...prev, avdNotes]);
      setAvdNotes("");
    } else {
      toast.error("invalid Data!....");
    }
  }
  // avd data export vareable (avd_Data)
  // =========================================

  // =========================================
  // #info- X-Ray setting
  const [opgSetup, setOPG] = useState(false);
  const [iopaSetuo, setIopa] = useState(false);
  // create opg 
  const opg = opgSetup === true ? ("* OPG X-ray") : ("");
  const iopa = iopaSetuo === true ? ("* IOPA View") : ("");
  // IOPA Graph setting
  const [iopaLT, setIopaLT] = useState("");
  const [iopaRT, setIopaRT] = useState("");
  const [iopaLB, setIopaLB] = useState("");
  const [iopaRB, setIopaRB] = useState("");
  const iopaGraphData = {
    LT: iopaLT,
    RT: iopaRT,
    LB: iopaLB,
    LR: iopaRB
  }
  // create iopaData 
  const iopaData = {
    title: iopa,
    graphOn: iopaSetuo,
    graph: iopaGraphData
  }
  // Create Xray Data 
  const x_ray = {
    opg: opg,
    iopa: iopaData
  }
  // X-Ray data export vareable (x-ray)
  // ==================================

  // Api Request Json Create
  const api_CC_OE_AVD_Xray = {
    cc: cC_Data,
    oe: oE_Data,
    avd: avd_Data,
    x_ray: x_ray
  }
  // Data call out Function

  const handelRun = () => {
    if (typeof on_CC_OE_ADV_XRY === "function") {
      on_CC_OE_ADV_XRY(api_CC_OE_AVD_Xray);
    }
  }

  setTimeout(handelRun, 1000)





  return (
    <>

      <div className="ccOg flex wrap">
        {/* ================================== */}
        {/* =================C/C============== */}
        <fieldset>



          <legend>
            <span className="bigText">C/C</span>
          </legend>



          <div>
            <div className="uiInput animation">
              <input list="cclist" className="fxInput" type="text" placeholder="C/C Input Value" value={ccNotesData} onInput={(e) => setCcNotesData(e.target.value)} />
              <span className="opction">
                <input
                  onChange={handleCcGraps}
                  checked={ccgraps}
                  type="checkbox" />
              </span>
              <datalist id="cclist">
                <option value="1">1</option>
              </datalist>
              <button onClick={handelJsonCC}>
                Add
              </button>
            </div>
          </div>



          <div className="padding flex beet">

            <div>

              <ol type="i">
                {
                  ccjsonData.map((item, index) => (
                    <li key={index}>
                      {item}
                    </li>
                  ))
                }
              </ol>

            </div>



            <div className="padding">







              {/* <p className="flex medel opction">

                <div className="uiInput flex center medel">
                  <label>
                    Enable graphs
                  </label>
                  <input
                    onChange={handleCcGraps}
                    checked={ccgraps}
                    type="checkbox" />
                </div>

              </p>
              <br /> */}




              {
                ccgraps === true ?
                  (
                    <div className="flex medel center cloman animation w100">
                      <div className="flex">

                        <div className="rayBox borderRB">
                          <input type="checkbox" className="checkSystem"
                            onChange={(e) => setCcLT(e.target.checked)}
                          />
                        </div>
                        <div className="rayBox borderLB">
                          <input type="checkbox" className="checkSystem"
                            onChange={(e) => setCcRT(e.target.checked)}
                          />
                        </div>
                      </div>
                      <div className="flex">
                        <div className="rayBox borderRT">
                          <input type="checkbox" className="checkSystem" onChange={(e) => setCcLB(e.target.checked)} />
                        </div>
                        <div className="rayBox borderLT">
                          <input type="checkbox" className="checkSystem"
                            onChange={(e) => setCcRB(e.target.checked)} />
                        </div>
                      </div>
                    </div>
                  )
                  :
                  ("")
              }
            </div>
          </div>
        </fieldset>
        {/* ======================================= */}

        {/* ===================O/E================= */}
        <fieldset>
          <legend>
            <span className="bigText">
              O/E
            </span>
          </legend>



          <div>

            {

              (
                <div>
                  <div className="flex mdel">
                    <div className="animation uiInput">
                      <input value={oeNotesData} type="text" placeholder="O/E Inputs Value" className="fxInput" onInput={(e) => setOeData(e.target.value)} />
                      <span className="opction">
                        <input type="checkbox" onChange={(e) => setOEGrapsSetup(e.target.checked)} />
                      </span>
                      <button onClick={handelOeGobalCreate}>
                        Add
                      </button>
                    </div>
                  </div>
                  <div>
                    <ol type="i">
                      {
                        oeJsonData.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))
                      }
                    </ol>
                  </div>
                </div>
              )

            }
          </div>








          <div className="padding">
            {/* <p className="flex medel">
              Enable graphs
              <input type="checkbox" onChange={(e) => setOEGrapsSetup(e.target.checked)} />
            </p>
            <br /> */}







            {
              oeGrapsSetup === true ? (
                <div className="flex medel center cloman animation w100">
                  <div className="flex">
                    <div className="rayBox borderRB">
                      <input type="text" className="false" onInput={(e) => setOeLT(e.target.value)} />
                    </div>
                    <div className="rayBox borderLB">
                      <input type="text" className="false" onInput={(e) => setOeRT(e.target.value)} />
                    </div>
                  </div>
                  <div className="flex">
                    <div className="rayBox borderRT">
                      <input type="text" className="false" onInput={(e) => setOeLB(e.target.value)} />
                    </div>
                    <div className="rayBox borderLT">
                      <input type="text" className="false" onInput={(e) => setOeRB(e.target.value)} />
                    </div>
                  </div>
                </div>
              ) : ("")
            }
          </div>
        </fieldset>
        {/* ========================================== */}

        {/* ==================ADV===================== */}
        <fieldset>
          <legend>
            <span className="bigText">
              ADV
            </span>
          </legend>
          <div>

            {

              (
                <div>
                  <div className="uiInput animation">
                    <input
                      type="text"
                      placeholder="AVD Input Notes"
                      onInput={(e) => setAvdNotes(e.target.value)}
                      className="fxInput"
                      value={avdNotes}
                    />
                    <span className="opction">
                      <input
                        type="checkbox"
                        onInput={(e) => setAvdGraphSetup(e.target.checked)}
                      />
                    </span>
                    <button onClick={handelAdvJsonData}>
                      Add
                    </button>
                  </div>
                  <div>
                    <ol type="i">
                      {
                        advJsonData.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))
                      }
                    </ol>
                  </div>
                </div>
              )
            }
          </div>

          <div>
            {/* <p className="flex medel">
              Enable Graph
              <input
                type="checkbox"
                onInput={(e) => setAvdGraphSetup(e.target.checked)}
              />
            </p>
            <br /> */}
            {
              avdGraphSetup === true ?
                (
                  <div className="flex medel center cloman animation w100">
                    <div className="flex">
                      <div className="rayBox borderRB">
                        <input type="text" className="false" onInput={(e) => setAvdLT(e.target.value)} />
                      </div>
                      <div className="rayBox borderLB">
                        <input type="text" className="false" onInput={(e) => setAvdRT(e.target.value)} />
                      </div>
                    </div>
                    <div className="flex">
                      <div className="rayBox borderRT">
                        <input type="text" className="false" onInput={(e) => setAvdLB(e.target.value)} />
                      </div>
                      <div className="rayBox borderLT">
                        <input type="text" className="false" onInput={(e) => setAvdRB(e.target.value)} />
                      </div>
                    </div>
                  </div>
                ) : ("")
            }
          </div>
        </fieldset>
        {/* ===================================== */}
        {/* ===============X-ray================= */}
        <fieldset>
          <legend>
            <span className="bigText">
              X-Ray
            </span>
          </legend>

<div className="flex">

          <div className="padding ">
            <div className="uiInput">
              <label>OPG X-ray</label>
              <span className="opction">
                <input type="checkbox" onChange={(e) => setOPG(e.target.checked)} />
              </span>
            </div>
            <p>
              {opg}
            </p>
          </div>

<hr />


          <div className="padding">
            <div className="uiInput">
              <label>
                IOPA View
              </label>
              <span className="opction">
                <input type="checkbox" onChange={(e) => setIopa(e.target.checked)} />
              </span>
            </div>
            <p>
              {iopa}
            </p>
            {
              iopaSetuo === true ?
                (
                  <div className="flex medel center cloman animation w100">
                    <div className="flex">
                      <div className="rayBox borderRB">
                        <input type="text" className="false" onInput={(e) => setIopaLT(e.target.value)} />
                      </div>
                      <div className="rayBox borderLB">
                        <input type="text" className="false" onInput={(e) => setIopaRT(e.target.value)} />
                      </div>
                    </div>
                    <div className="flex">
                      <div className="rayBox borderRT">
                        <input type="text" className="false" onInput={(e) => setIopaLB(e.target.value)} />
                      </div>
                      <div className="rayBox borderLT">
                        <input type="text" className="false" onInput={(e) => setIopaRB(e.target.value)} />
                      </div>
                    </div>
                  </div>
                ) : ("")
            }
          </div>


</div>

        </fieldset>
        {/* ===================================== */}

      </div>
    </>
  );
}
