// import BookingCard from "@/components/BoookingCard";
// import { DeleteAlert } from "@/components/DeleteAlert";
// import { EditModal } from "@/components/EditModal";
const EditModal = dynamicImport(() => import("@/components/EditModal").then(mod => mod.EditModal), { ssr: false });
const DeleteAlert = dynamicImport(() => import("@/components/DeleteAlert").then(mod => mod.DeleteAlert), { ssr: false });
const BookingCard = dynamicImport(() => import("@/components/BoookingCard"), { ssr: false }); 
import { auth } from "@/lib/auth";
import { Button } from "@heroui/react";
import { headers } from "next/headers";
import Image from "next/image";
import { FaRegCalendar } from "react-icons/fa6";
import { LuMapPin } from "react-icons/lu";


export const dynamic = "force-dynamic";

const DestinationDetailsPage = async ({params}) => {
    const {id} = await params;
 
    // ১. Better-Auth থেকে রেসপন্স নিন
    const authResponse = await auth.api.getToken({
        headers: await headers() 
    });

    const token = authResponse?.token || authResponse?.data?.token; 
    
    
    console.log("Next.js Server Terminal Token:", token);

    const res = await fetch(`http://localhost:5000/destination/${id}`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}` 
        },
        cache: "no-store"
    });

    const destination = await res.json();
    const {_id, imageUrl, price, destinationName, duration, country, description} = destination;

    return (
        <div className="max-w-full mx-auto">
           <div className="flex items-center gap-3 justify-end">
             <EditModal destination={destination}/>
            <DeleteAlert destination={destination}/>
           </div>
            <Image className="w-full h-100 object-cover" src={imageUrl} alt={destinationName} height={400} width={400}/>
            <div className="flex justify-between">
                <div className="p-2">
                        <div className="flex items-center gap-1">
                            <LuMapPin/> <span>{country}</span>
                        </div>
                       <div className="flex justify-between">
                        <div>
                             <div>
                            <h2 className="text-2xl font-bold"> 
                                {destinationName}
                            </h2>
                        </div>
                         <div className="flex items-center gap-1">
                            <FaRegCalendar/> <span>{duration}</span>
                        </div>
                        </div>
                       </div>

                        <h1 className="mt-10 text-2xl font-bold">OverView</h1>
                        <p>{description}</p>
                    </div>
                    
                    <BookingCard destination={destination}/>
            </div>
        </div>
    );
};

export default DestinationDetailsPage;
