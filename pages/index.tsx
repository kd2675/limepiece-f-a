import React, {useEffect} from 'react';
import {useRouter} from "next/router";

const Index = () => {
    let router = useRouter();
    useEffect(()=>{
        router.push('/login')
    }, [])
    return (
        <div>

        </div>
    );
};

export default Index;