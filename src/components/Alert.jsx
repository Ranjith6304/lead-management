import React from 'react';


export default function Alert({ type = 'info', children, onClose }) {
    const styles = {
        success: 'bg-green-50 text-green-800 border-green-200',
        error: 'bg-red-50 text-red-800 border-red-200',
        info: 'bg-blue-50 text-blue-800 border-blue-200',
    };
    return (
        <div className={`border rounded-md px-4 py-3 ${styles[type]}`}>
            <div className="flex items-start justify-between gap-4">
                <div>{children}</div>
                {onClose && <button onClick={onClose} className="text-sm underline">Dismiss</button>}
            </div>
        </div>
    );
}