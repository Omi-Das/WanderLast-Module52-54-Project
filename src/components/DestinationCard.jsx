import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { FaRegCalendar } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { LuMapPin } from "react-icons/lu";


const DestinationCard = ({destination}) => {
    const {_id, imageUrl, price, destinationName, duration, country, description} = destination
    return (
        <div className="border">
            <Image
            src={imageUrl}
            className="border"
            alt={destinationName}
            height={400}
            width={400}
            />
        <div className="p-2">
            <div className="flex items-center gap-1">
                {" "}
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
           <div className="text-2xl font-bold">${price}</div>
        </div>
       <Link href={`/destinations/${_id}`} >
        <Button variant="ghoost" className={'mt-1 text-cyan-500'}>
       <FiExternalLink/> Book Now
        </Button>
       </Link>
        </div>
    );
};

export default DestinationCard;