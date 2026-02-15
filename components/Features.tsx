import EventCard from "./EventCard"

const Features = () => {
  return (
    <section className="mt-10 flex flex-wrap items-center gap-12 justify-center">
        {Array(10).fill(1).map((event, index) => (
            <EventCard title={"Solana Hackathon"}
              slug={`${(index) % 6 + 1}`} date={"15-2-2026"} time={"11:00 am"}
            image={`/images/event${(index) % 6 + 1}.png`}
            venue="San Fransico"
            key={index}></EventCard>
        ))}
    </section>
  )
}

export default Features