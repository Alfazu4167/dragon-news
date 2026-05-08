import logo from '@/assets/logo.png'
import Image from 'next/image';
import { format, compareAsc } from "date-fns";

const Header = () => {
    return (
        <div className='text-center py-5 space-y-2'>
            <Image src={logo} width={300} height={300} alt='the dragon news' className='mx-auto'></Image>
            <p>Journalism Without Fear or Favour</p>
            <p>{format(new Date(), "eeee, MMM dd, yyyy")}</p>
        </div>
    );
};

export default Header; 