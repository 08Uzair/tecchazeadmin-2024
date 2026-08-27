import {SolitoImage } from "solito/image"

const BackgroundImage = ({ src, alt, ...rest }: any) => {
  return (
    <>
      <SolitoImage src={src} alt={alt} fill {...rest} />
    </>
  )
}

export default BackgroundImage
