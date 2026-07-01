import React, { useState } from 'react'

const App = () => {

  const [tittle, settittle] = useState("")
  const [detail, setdetail] = useState("")
  const [task, settask] = useState([])
  const [color, setcolor] = useState("border-white")


  function submit(e){
    e.preventDefault()

    if(tittle==="" || detail===""){
      
  setcolor("border-red-500");

  setTimeout(() => {
    setcolor("border-white");
  }, 500); 
    }
    else{
    const copyTask = [...task]
    copyTask.push({tittle,detail})
    settask(copyTask)

    settittle("")
    setdetail("")
    }

    

  }

  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1)

    settask(copyTask)
  }


  return (
    <div className='h-full lg:h-screen lg:flex  bg-[#000000] text-white p-10 '>
      <div className="h-full w-full lg:w-1/2  lg:px-5 ">
        <form className='flex flex-col gap-10' onSubmit={(e)=>{submit(e)}}  >
          <h1 className='text-5xl font-medium'>Add Notes</h1>
          <input type="text"
            placeholder='Write Topic'
            // className=" border-2 ${color}  w-full h-15 p-2 rounded-lg focus:outline-none "
            className={`border-2 ${color}  w-full h-15 p-2 rounded-lg focus:outline-none `}
            value={tittle}
            onChange={(e)=>{settittle(e.target.value)}}
          />
          
          <textarea name="" id="" 
            input="text"
            value={detail}
            onChange={(e)=>{setdetail(e.target.value)}}
          className={`focus:outline-none  border-2 ${color} rounded-lg w-full min-h-40 max-h-40 p-2`}
          placeholder='Write its Details'></textarea>
          <button className='border-2 border-white w-full h-15 p-2 rounded-lg font-bold text-xl text-black bg-white active:bg-yellow-100'>Submit</button>

        </form>
      </div>
  
      <div className=" h-full w-full lg:w-1/2 mt-10 lg:mt-0  ">
          <h1 className='text-5xl font-medium ' >Recent Notes</h1>
<div className="h-150 w-full my-10 flex flex-wrap justify-start gap-10 overflow-y-auto [scrollbar-width:none] ">
              {task.map((elem,idx)=>{
                return <div key={idx} className="flex flex-col justify-between h-50 w-30 lg:h-70 overflow-y-scroll [scrollbar-width:none]  lg:w-50  shrink-0 rounded-3xl leading-tight bg-cover text-black px-5 py-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
                  <div className="">
                    <h1 className='text-m lg:text-3xl font-semibold capitalize'>{elem.tittle}</h1>
                  <p className='text-sm lg:text-2xl'>{elem.detail}</p>
                  </div>
                  <button className='bg-red-500 ' 

                  
                  onClick={() => {
                deleteNote(idx)
              }}
                  
                  >Delete</button>
                </div>
              })}
          </div>      </div>
    </div>
  )
}

export default App