import Link from "next/link"
import Image from "next/image"

interface EventCardProps {
    title: string,
    slug: string,
    image: string,
    venue: string
    date: string,
    time: string,
}

const EventCard = ({title, slug, image, date, time, venue}: EventCardProps) => {
  return (
    <div className="bg-[#171717]/5
    hover:bg-[#171717]/10 ring ring-gray-700
    rounded-2xl hover:ring-2" >
    <Link href={`/events/${slug}`} >
        <Image src={image} height={250} width={350}
        className="rounded-t-2xl rounded-b-lg 
        "
        alt={"event1"}></Image>
        <div className="px-2 m-2">

        <div className="flex flex-row gap-2 text-gray-400 mt-2">
            <Image src={"/icons/pin.svg"} height={15} width={15} alt="pin"></Image>
            <pre>
                {venue}
            </pre>
        </div>
        <span className="text-2xl font-semibold
         text-white/80" >
            {title}
        </span>
        <div className="flex gap-4">
        <div className="flex flex-row gap-2 text-gray-400">
            <Image src={"/icons/calendar.svg"} height={15} width={15} alt="pin"></Image>
            <pre>
                {date}
            </pre>
        </div>
        <div className="flex flex-row gap-2 text-gray-400">
            <Image src={"/icons/clock.svg"} height={15} width={15} alt="pin"></Image>
            <pre >
                {time}
            </pre>
        </div>
        </div>
        </div>
    </Link>
    </div>
  )
}

export default EventCard