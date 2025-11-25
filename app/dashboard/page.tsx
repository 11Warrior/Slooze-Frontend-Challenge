import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation';


 const  Dashboard  = async () => {
  const session = await getServerSession();


  if (!session) redirect('/login');
  
  (session as any).user?.role !== "Manager" && redirect('/login') 

  return (
    <div>Dashboard</div>
  )
}

export default Dashboard