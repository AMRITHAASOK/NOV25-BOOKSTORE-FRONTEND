import React, { useContext, useEffect } from 'react'
import Header from '../components/Header'
import { FloatingLabel } from 'flowbite-react'
import { Label, Radio } from "flowbite-react";
import { Card } from "flowbite-react";
import { Link } from 'react-router-dom';
import { viewAllBooksAPI } from '../../services/allAPIs';
import { searchContext } from '../../context/SearchContextShare';

function AllBooks() {
      const [token,setToken]= React.useState("")
      const [allBooks,setAllBooks]=React.useState([])
      const [dummyBooks,setDummyBooks]=React.useState([])
    const {searchKey,setSearchKey}=useContext(searchContext)
console.log(searchKey);

      console.log(token);
       useEffect(()=>{
        setToken(sessionStorage.getItem("token")) 
        viewAllBooks(searchKey)
        },[token,searchKey])

        const viewAllBooks=async(searchKey)=>{
            try{
                const reqHeader = {
                    Authorization: `Bearer ${token}`
                    }
                const response =await viewAllBooksAPI(searchKey,reqHeader)
                console.log(response);
                setAllBooks(response.data.viewBook)
                setDummyBooks(response.data.viewBook)
            }
            catch(err){
                console.log(err);
                
            }
        }

        const handleFilter=(fltr)=>{
            console.log(fltr);
            if(fltr=="All"){
                setAllBooks(dummyBooks)
            }
            else{
                 setAllBooks(dummyBooks.filter(item=>(item.category).toLowerCase().trim()==fltr.toLowerCase().trim()))

            }
        }


    return (
        <div>
            <Header />
                {
                    token?
                    <div>
                         <div className='mx-auto w-150 p-5'>
                <h1 className='text-center text-3xl m-4 '>Collections</h1>
                <FloatingLabel onChange={(e)=>setSearchKey(e.target.value)} variant="outlined" placeholder='Search books' style={{ backgroundColor: 'beige' }} />

            </div>
            <div className='flex'>
                <div className='p-20'>
                    <div className="flex max-w-md flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Radio onClick={()=>handleFilter("All")} id="united-state" name="countries" value="All"  />
                            <Label htmlFor="united-state">All Category</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Radio onClick={()=>handleFilter("Literary Fiction")} id="united-state" name="countries" value="Literary Fiction"  />
                            <Label htmlFor="united-state">Literary Fiction</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Radio onClick={()=>handleFilter("Philosophy")}  id="Philosophy" name="countries" value="Philosophy" />
                            <Label htmlFor="Philosophy">Philosophy</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Radio onClick={()=>handleFilter("Thriller")}  id="spain" name="countries" value="Thriller" />
                            <Label htmlFor="Thriller">Thriller</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Radio onClick={()=>handleFilter("Romance")}  id="uk" name="countries" value="Romance" />
                            <Label htmlFor="Romance">Romance</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Radio onClick={()=>handleFilter("Horror")}  id="Horror" name="countries" value="Horror"  />
                            <Label htmlFor="Horror" >
                               Horror
                            </Label>
                        </div>
                         <div className="flex items-center gap-2">
                            <Radio onClick={()=>handleFilter("Auto Biography")}  id="Auto Biography" name="countries" value="Auto Biography"  />
                            <Label htmlFor="Auto Biography" >
                            Auto Biography
                            </Label>
                        </div>

                         <div className="flex items-center gap-2">
                            <Radio onClick={()=>handleFilter("Self help")}  id="Self help" name="countries" value="Self help"  />
                            <Label htmlFor="Self help" >
                            Self help
                            </Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Radio onClick={()=>handleFilter("Politics")}  id="Politics" name="countries" value="Politics"  />
                            <Label htmlFor="Politics" >
                        Politics
                            </Label>
                        </div>
                    </div>
                </div>
                <div>
                    <div className='flex flex-wrap '>
                      {
                        allBooks.length>0?
                        allBooks.map(item=>(
                             <Link to={`/viewbook/${item._id}`}>
                        <Card className="h-150 w-100 m-5 text-center">
                            <img src={item.imageUrl} className='h-100' alt="" />
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                             <p> {item.title}</p> 
                             <p>  $ :  {item.price}</p> 
                            
                            </h5>
                           
                        </Card>
                       </Link>
                        ))
                        :"No books found..."
                      }


                      
                    </div>
                </div>
            </div>
                    </div>
                    :
                    <div className='h-screen bg-amber-100 text-center'>
                        <h1 className='text-5xl text-center pt-60'>Please Login</h1>
                       <Link to={'/login'}>
                        <button className='bg-amber-950 !text-amber-50 p-4 rounded-2xl mt-4 shadow-2xl'>Login Now</button>
                       </Link>
                    </div>
                }
        </div>
    )
}

export default AllBooks
