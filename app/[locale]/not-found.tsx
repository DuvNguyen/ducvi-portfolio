import { locale } from 'next/root-params'
import NotFoundView from '@/components/NotFoundView'

export default async function NotFound() {
  return <NotFoundView locale={(await locale()) === 'vi' ? 'vi' : 'en'} />
}
