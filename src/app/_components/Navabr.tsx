'use client'
import React, { use, useState } from "react";
import Link from "next/link"; 
import logo from "../../assets/images/freshcart-logo.svg";
import Image from "next/image";  
import { useSession , signOut } from "next-auth/react";
import { sign } from "crypto";

export default function Navbar() {
  const {data:session,status} = useSession();//useSession();
  const [isOpen, setOpen] = useState(true)
  const links = [
    { path: "/", Element: "Home" },
    { path: "/products", Element: "products" },
    { path: "/cart", Element: "cart" },
    
  ]
  const auths = [
    { path: "/auth/login", Element: "login" },
    { path: "/auth/register", Element: "register" },
    
    
    
  ];
  
    function handleLogOut(){
        
      signOut({callbackUrl: "/auth/login"});

    }
    

  console.log(session);
  return (
    <nav className="bg-light border-gray-200 dark:bg-gray-900">
      <div className="dmax-w-screen-xl flex flex-wrap md:flex-nowrap items-center mx-auto p-4 gap-5">
        <Image src={logo} alt="Freshcart Logo" />
{session?.user?.name}

        
        <button
        onClick={() => setOpen(!isOpen)}
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-between text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focdus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        
        <div className = {`${isOpen&&"hidden"} w-full md:flex justify-between`} id="navbar-default">
          <ul className="font-medium flex flex-col p-5 md:p-0 mt-4 border border-gray-100 rounded-lg  md:flex-row  gap-5 md:mt-0 md:border-0 md:bg-light dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            {links.map((link) => (
              <li key={link.path}>
                <Link href={link.path} className="block py-2 px-3 text-gray-500  rounded-sm md:bg-transparent md:p-0 dark:text-white md:dark:text-blue-500"
                  aria-current="page"
                >

                  
                  {link.Element.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="font-medium flex flex-col p-5 md:p-0 mt-4 border border-gray-100 rounded-lg  md:flex-row  gap-5 md:mt-0 md:border-0 md:bg-light dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">


            <li><i className="fa-brands fa-facebook"></i></li>
            <li><i className="fa-brands fa-twitter"></i></li>
            <li><i className="fa-brands fa-instagram"></i></li>
            <li><i className="fa-brands fa-linkedin"></i></li>

            {status=="unauthenticated"?
            <>
                        
            {auths.map((link) => (
              <li key={link.path}>
                <Link href={link.path} className="block py-2 px-3 text-gray-500  rounded-sm md:bg-transparent md:p-0 dark:text-white md:dark:text-blue-500"
                  aria-current="page"
                >
                  {link.Element.toUpperCase()}
                </Link>
              </li>
            ))}
            </>:
            
            <>
            <li className="cursor-pointer" onClick={handleLogOut}>LogOut</li>
            <li><Link href={'/cart'}>cart</Link><i className=" fa-solid fa-cart-shopping"></i></li>
            </>
}



            

          </ul>
        </div>
      </div>
    </nav>
  );
}
