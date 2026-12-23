import React, { useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const [data, setData] = useState<IItem[]>(props.initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingValue, setEditingValue] = useState('');

    const sortedData = [...data].sort((a, b) =>
        props.sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    function startEditing(item: IItem) {
        setEditingId(item.id);
        setEditingValue(item.name);
    }

    function saveEditing() {
        setData((currentData) =>
            currentData.map((item) =>
                item.id === editingId ? { ...item, name: editingValue } : item,
            ),
        );
        setEditingId(null);
    }

    function cancelEditing() {
        setEditingId(null);
    }

    return (
        <div>
            {sortedData.map((item) => (
                <div key={item.id}>
                    {editingId === item.id ? (
                        <input
                            value={editingValue}
                            onChange={(event) =>
                                setEditingValue(event.target.value)
                            }
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    saveEditing();
                                }
                                if (event.key === 'Escape') {
                                    cancelEditing();
                                }
                            }}
                        />
                    ) : (
                        <span onClick={() => startEditing(item)}>
                            {item.name}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );
}
