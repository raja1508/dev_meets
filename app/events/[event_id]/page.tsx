import Image from "next/image";

const page = async ({params}: {params: Promise<{event_id: string}>}) => {
    const {event_id} = await params;

  return (
    <div className="flex flex-col justify-center items-center">
        <Image src={`/images/event${event_id}.png`} height={250} width={350}
            className="rounded-xl ring ring-gray-800"
        alt={"event1"}>
        </Image>
        <div className="flex flex-row gap-2 text-gray-400">
            <Image src={"/icons/pin.svg"} height={15} width={15} alt="pin"></Image>
            <pre>
                venue
            </pre>
        </div>
                <pre className="text-xl font-semibold text-white/80" >
                    title
                </pre>
                <div className="flex gap-4">
                <div className="flex flex-row gap-2 text-gray-400">
                    <Image src={"/icons/calendar.svg"} height={15} width={15} alt="pin"></Image>
                    <pre>
                        date
                    </pre>
                </div>
            <div className="flex flex-row gap-2 text-gray-400">
                <Image src={"/icons/clock.svg"} height={15} width={15} alt="pin"></Image>
                <pre >
                    time
                </pre>
            </div>
        </div>
    </div>
  )
}

export default page