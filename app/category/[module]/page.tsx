import { CategoryPage } from '@/components/pages/CategoryPage';
export default async function Page({params}:{params:Promise<{module:string}>}){const {module}=await params;return <CategoryPage slug={module}/>}
