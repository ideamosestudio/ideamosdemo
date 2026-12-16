const paths={
 search:"M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0Z",
 ai:"M10 3Q11 12 20 13Q11 14 10 23Q9 14 1 13Q9 12 10 3ZM19 1v7m-3.5-3.5h7",
 phone:"M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM10 5h4m-3 14h2",
 chat:"M4 3h16q2 0 2 2v11q0 2-2 2h-9l-6 4v-4H4q-2 0-2-2V5q0-2 2-2Zm3 6h10M7 13h6",
 trust:"M12 2l9 4v5q0 7-9 11Q3 18 3 11V6Zm-4 10 3 3 5-6",
 check:"M4 12l5 5L20 6",
 grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
 scope:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
 price:"M18 7q-1-3-6-3c-7 0-8 7 0 8s7 8 0 8q-5 0-6-3M12 2v20",
 settings:"M2 7h5m5 0h10M2 17h10m5 0h5M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z"
};
export default function Glyph({icon}:{icon:keyof typeof paths}){
 return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[icon]}/></svg>;
}
