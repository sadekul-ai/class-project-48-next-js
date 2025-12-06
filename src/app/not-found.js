import Link from 'next/link';
import React from 'react';
import Home from './page';

const NotFoundPage = () => {
    return (
        <div>
            <Link href="/"><h1>Go Back to Home </h1></Link>
        </div>
    );
};

export default NotFoundPage;