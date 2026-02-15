
const page = async ({params}: {params: Promise<{id: string}>}) => {
    const {id} = await params;
  return (
    <div>
        User #{id} information
    </div>
  )
}

export default page