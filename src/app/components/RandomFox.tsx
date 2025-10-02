import {JSX, FC} from 'react'

// export const RandomFox = () => {
//   return <img />
// }

const numeroAleatorio = ():number => Math.floor(Math.random() * (123 - 1 + 1)) + 1;

export const RandomFox = (): JSX.Element => {
  const image:string=`https://randomfox.ca/images/${numeroAleatorio()}.jpg`
  return <img width={320} height='auto' className='rounded' src={image}/>
}
