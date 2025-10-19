import React, { Suspense } from 'react';
import Category from '../Category';

const LeftAside = () => {
    return (
        <div>
            <Suspense fallback={<span className="loading loading-bars loading-md"></span>}>
                <Category></Category>
            </Suspense>
        </div>
    );
};

export default LeftAside;