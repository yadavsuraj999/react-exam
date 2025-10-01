import { addDoc, collection, getDocs } from "firebase/firestore"
import { useEffect, useState } from "react"
import { db } from "../config/fireStore"
import { useNavigate } from "react-router-dom"

const Addblog = () => {

    const [input, setInput] = useState({
        name: "", blogdetail: "" 
    })

    const naviget = useNavigate()

    useEffect(()=>{
        fetchBlog()
    }, [])

    const fetchBlog = async ()=>{
        const data = await getDocs(collection(db, "shose"))
        const blogs = data.docs.map((blog)=>{
           
        }) 
    }

    const handleChange = (e)=>{
        setInput({...input, [e.target.id]: e.target.value})
    }

    const handleSubmit = async (e) =>{
        e.preventDefaul()

        try {
            await addDoc(collection(db, "blog"), input)
            setInput({name: "", blogdetail: "" })
            naviget("/header")
        } catch (error) {
            alert(error)
        }

    }

    return (
        <div>
            <form className="max-w-sm mx-auto flex h-screen items-center"
            onSubmit={handleSubmit}>
                <div className="">
                    <div className="mb-5">
                        <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 ">Blog Name</label>
                        <input value={input.name} type="text" id="name" className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                        required 
                        onChange={handleChange}/>
                    </div>
                    <div className="mb-5">
                        <label htmlFor="blogdetail" className="block mb-2 text-sm font-medium text-gray-900 ">Blog detail</label>
                        <input type="text" id="blogdetail" className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " required 
                        onChange={handleChange}/>
                    </div>
                    {/* <div className="mb-5">
                        <label htmlFor="repeat-password" className="block mb-2 text-sm font-medium text-gray-900 ">Repeat password</label>
                        <input type="password" id="repeat-password" className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " required />
                    </div> */}

                    <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center ">Add blog</button>
                </div>
            </form>

        </div>
    )
}

export default Addblog