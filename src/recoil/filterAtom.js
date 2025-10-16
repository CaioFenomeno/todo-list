import  { atom } from 'recoil';

export const filterAtom = atom({
    key: 'filterAtom',
    default: 'todas', // 'todas', 'concluidas', 'pendentes'
});