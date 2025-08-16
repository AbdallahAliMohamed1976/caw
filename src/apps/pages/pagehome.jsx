import React from 'react'
import Header from '../layout/header';
import Footer from '../layout/footer';
import styl from '../sty/pagehome.module.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import { useState ,useEffect } from 'react';
const Pagehome = () => {
  const num = 0 ;
  const [numberrole , setnumberrole] =useState(num);
  const [numberrole2 , setnumberrole2] =useState(num);
  const [numberrole3 , setnumberrole3] =useState(num);

  useEffect(()=>{
    const timeuse = setInterval(() => {
      setnumberrole2(relo=>{

        if(relo <=12000 ){

          return relo + 1 
        }else{
          clearInterval(timeuse)
          return relo;
        }

      })
      
    }, 100);

    return ()=> clearInterval(timeuse);



  },[])


    useEffect(()=>{
    const timeuse = setInterval(() => {
      setnumberrole3(relo=>{

        if(relo <=12000 ){

          return relo + 1 
        }else{
          clearInterval(timeuse)
          return relo;
        }

      })
      
    }, 100);

    return ()=> clearInterval(timeuse);



  },[])

  
  useEffect(()=>{


  const inter =setInterval(()=>{


    setnumberrole(pre => {

    if(pre <= 600 ){
      return pre + 1


    }else{

      clearInterval(inter)

      return pre 
    }



  })


  },100)

  return ()=> clearInterval(inter)



   
  

  },[])
  return (
    <>
    <Header />

    {/* slider carsoule  */}

    <section className='w-full h-[450px] overflow-hidden relative bg-red-500'>
      <img src='./card.png' alt='mas'  className='w-[100%] h-[100%] object-fill'  />


      <div className={`w-[350px] h-[250px] flex flex-col justify-around p-2 text-white ${styl.card}`}>

        <h2 >

          Animals 

        </h2>


        <p>
          Explore our selected livestock collection and discover the finest breeds with top quality and trusted care.


        </p>





           <Button variant="success" className='w-[150px] translate-x-32'><a className='!text-white !no-underline' href='###'> Learn More </a> </Button>
      </div>




    </section>
    {/* slider end */}


    {/* body s */}
    <aside className='w-full h-[300px] flex justify-around items-center overflow-hidden '>

      <div className='w-[200px] h-[55%] border-b-8 border-black flex flex-col p-2'>

        <h3 className='mb-4 text-[25px]'> Number of sales  </h3>

        <p>
          $
        {numberrole} 
        </p>

      </div>

         <div className='w-[200px] h-[55%] border-b-8 border-black flex flex-col p-2'>

        <h3 className='mb-4 text-[25px]'>Number of visitors</h3>

        <p>
          {numberrole2}
        </p>

      </div>


         <div className='w-[200px] h-[55%] border-b-8 border-black flex flex-col p-2'>

        <h3 className='mb-4 text-[25px]'>  Number of browsers  </h3>

        <p>
          {numberrole3}
        </p>

      </div>


    </aside>
    {/* body e */}

    <div className='w-full h-[600px] flex justify-center items-center '>


      <aside className={`w-[80%] h-[90%] border-2 border-solid ${styl.tral} flex justify-between items-center flex-wrap   `}>

        <div className={`w-[49%] h-[50%] bg-red-500 ${styl.tra} overflow-hidden relative `}>

          <img src='/RE.png'alt='' className={styl.img}/>
          <div className=' w-[120px] h-[40px] absolute left-0 bottom-2  overflow-hidden '>
            <button className='w-full h-full border-none bg-red-800 text-center content-center hover:bg-red-400 text-black  '>
              <a className='!no-underline text-black' href='##' >  Buy Now  </a>
              
              
             </button>
          </div>


          
           
           </div>
        <div className={`w-[49%] h-[50%] bg-blue-500 ${styl.tra2} overflow-hidden relative`}>

          <img src='/cc.png'alt='' className={styl.img}/>
            <div className=' w-[120px] h-[40px] absolute right-0  bottom-2  overflow-hidden '>
            <button className='w-full h-full border-none  bg-red-800 text-center content-center hover:bg-red-400 text-black  '>
              <a className='!no-underline text-black' href='##' >  Buy Now  </a>
                
              
             </button>
          </div>

          
          
          
           </div>
        <div className={`w-[49%] h-[50%] bg-yellow-500 ${styl.tra3} overflow-hidden relative`}>
          <img src='/cc.png'alt='' className={styl.img}/>

            <div className=' w-[120px] h-[40px] absolute left-0 bottom-2  overflow-hidden '>
            <button className='w-full h-full border-none bg-red-800 text-center content-center hover:bg-red-400 text-black  '>
              <a className='!no-underline text-black' href='##' >  Buy Now  </a>
              
              
             </button>
          </div>
          
           </div>
        <div className={`w-[49%] h-[50%] bg-red-500 ${styl.tra4} overflow-hidden relative`}> 

            <img src='/RE.png'alt='' className={styl.img}/>

              <div className=' w-[120px] h-[40px] absolute right-0 bottom-2  overflow-hidden '>
            <button className='w-full h-full border-none bg-red-800 text-center content-center hover:bg-red-400 text-black  '>
              
              <a className='!no-underline text-black' href='##' >  Buy Now  </a>
              
             </button>
          </div>
        </div>
       

        

      </aside>



    </div>

    <section className='w-full h-[500px] bg-amber-800 flex justify-center items-center overflow-hidden relative '>

      <aside className={`w-[90%] h-[90%] flex justify-between items-center overflow-hidden ${styl.move}`}>

        <div className={`w-[50%] h-full overflow-hidden bg-green-700 ${styl.round2}`} >

          <form className='w-full h-full flex flex-col bg-lime-700
           p-5'>
            <label>
              Name:
            </label>

            <input className='mb-2 text-center' type='text' placeholder='name' max={11}  />
            <abel>
              Message:
            </abel>
            <textarea className='mb-3' rows={5} cols={5} >

            </textarea>

             <button className='w-[120px] mb-3 h-[30px] border-none bg-green-800 text-center content-center hover:bg-red-400 text-black  '>
              
              <a className='!no-underline text-black' href='##' >  Buy Now  </a>
              
             </button>

            
          </form>

        </div>

        <div className={`w-[50%] h-full overflow-hidden bg-green-700 ${styl.round}`}>
          <img src='./card.png ' alt='rr' className='object-fill w-full h-full ' />

        </div>


      </aside>



    </section>

    <Footer/>

    
    </>
  )
}

export default Pagehome