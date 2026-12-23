import { Route, Routes } from 'react-router-dom'

import MainLayout from '@/layouts/MainLayout/MainLayout';
import Home from '@/pages/Home/Home';
import NotFound from '@/pages/NotFound/NotFound';
import Random from '@/pages/Random/Random';
import Timer from '@/pages/timer/timer';
import Rea from '@/pages/Rea/Rea';
import Mat2 from '@/pages/Mat2/Mat2';
import Mat3 from '@/pages/Mat3/Mat3';
import Mat4 from '@/pages/Mat4/Mat4';
import Calculator from '@/pages/Kalkulator/Kal';
import BikiKor from '@/pages/BikiKor/BikiKor';


const AppRouter = () => {
    return <Routes>
        <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="*" element={<NotFound />} />
            <Route path="random" element={<Random />} />
            <Route path="timer" element={<Timer />} />
            <Route path="rea" element={<Rea />} />
            <Route path="mat" element={<Mat2 />} />
            <Route path="mat3" element={<Mat3 />} />
            <Route path="mat4" element={<Mat4 />} />
            <Route path="kalkulator" element={<Calculator />} />
            <Route path="bikiKor" element={<BikiKor />} />
        </Route>
    </Routes>
};

export default AppRouter;