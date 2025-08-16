import React from 'react'
import sty from '../sty/header&footer.module.css';
import '../../index.css';
import { GiSheep } from "react-icons/gi";
import { MdOutlineFilterList } from "react-icons/md";
import { useState  } from 'react';
import { MdFilterListOff } from "react-icons/md";

const Header = () => {
    const bool = false;
    const bool_list = false;

    const [isshowe ,setisshow ] = useState(bool);
    const [listshow ,setlistshow ] = useState(bool_list);


  return (
    <>
      <header className={sty.header}>

        <div className='w-[15%] h-[100%] bg-black flex flex-col justify-center items-center text-white '>

            <GiSheep className='text-yellow-400' />
            <h1 className={`text-yellow-400 ${sty.texts}`}>MarketSheep</h1>



        </div>


        <aside className='w-[50%] h-[100%] flex flex-col justify-end items-center text-white text-sm '>

            <div className='w-[100%] h-[50%] overflow-hidden'>

                <a style={{
                    textDecoration:'none'
                }} className={`inline-block w-[120px] h-full text-center content-center no-underline   ml-5 text-white hover:bg-yellow-400 hover:cursor-pointer ${sty.shadow}`} href='###'> <span className={sty.shadow}>Home</span> </a>
                <a style={{
                    textDecoration:'none'
                }}  className={`inline-block w-[120px] h-full text-center content-center no-underline   ml-5 text-white hover:bg-yellow-400 hover:cursor-pointer ${sty.shadow}`} href='###'> <span className={sty.shadow}> About Us </span>  </a>
                <a style={{
                    textDecoration:'none'
                }}  className={`inline-block w-[120px] h-full text-center content-center no-underline  ml-5 text-white hover:bg-yellow-400 hover:cursor-pointer ${sty.shadow}`} href='###'> <span className={sty.shadow}> Market </span>  </a>


            </div>

        </aside>
        

        <section className='w-[15%] h-full text-center content-center  relative '>

            { isshowe === true ? ( <MdOutlineFilterList onClick={()=>{
                setisshow(!isshowe)
                setlistshow(!listshow);
            }}/>)  : (  <MdFilterListOff onClick={()=>{
                setisshow(!isshowe)
                setlistshow(!listshow);

            }} />)  }


            


            <div style={{
                display:listshow === true ?'block':'none',
            }} className='w-[200px] h-auto p-3  bg-white shadow-2xl absolute left-[0px] top-[70px]  z-10 '>

                <div className='mb-1 pl-2 w-full h-auto text-left hover:bg-green-600'><a className='no-underline hover:!text-white'   href='##' style={{
                    textDecoration:'none',
                    color:'black'
                }}  > login </a></div>
                <div className='mb-1 pl-2 w-full h-auto text-left  hover:bg-green-600 '><a className='no-underline hover:!text-white' style={{
                    textDecoration:'none',
                                        color:'black'

                }}  href='##' > Sign up  </a></div>
                <div className='mb-1 pl-2 w-full h-auto text-left  hover:bg-green-600 '><a className='no-underline hover:!text-white'  style={{
                    textDecoration:'none',
                                        color:'black'

                }}  href='##' > Acount </a></div>
                <div className='mb-1 pl-2 w-full h-auto text-left  hover:bg-green-600'><a className='no-underline hover:!text-white'  style={{
                    textDecoration:'none',
                                        color:'black'

                }}  href='##' >  Travel bag </a></div>

            </div>
           
          



        </section>




      </header>
    </>
  );
};

export default Header;
