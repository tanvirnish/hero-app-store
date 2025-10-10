import { Outlet } from 'react-router';
import Footer from '../../Components/Footer/Footer';
import Navbar from '../../Components/Navbar/Navbar';

const Root = () => {
    return (
        <div className=' bg-[#e2dcdcce] flex flex-col min-h-screen'>
            <Navbar></Navbar>
            <div className='flex-1 '>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
           
        </div>
    )
};
export default Root;