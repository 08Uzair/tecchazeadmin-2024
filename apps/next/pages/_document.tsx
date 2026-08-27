import React from 'react'
import { AppRegistry, StyleSheet } from 'react-native'
import NextDocument, { Html, Head, Main, NextScript, DocumentContext } from 'next/document'

class MyDocument extends NextDocument {
  static async getInitialProps(ctx: DocumentContext) {
    // Register the main component
    AppRegistry.registerComponent('Main', () => Main)

    // @ts-ignore
    const { getStyleElement } = AppRegistry.getApplication('Main')
    const styles = [getStyleElement()]

    // Render the page
    const initialProps = await NextDocument.getInitialProps(ctx)

    // Get React Native Web styles
    // @ts-ignore
    const rnwStyle = StyleSheet.getSheet()

    return {
      ...initialProps,
      styles: (
        <>
          {initialProps.styles}
          {styles}
          <style
            id={rnwStyle.id}
            dangerouslySetInnerHTML={{ __html: rnwStyle.textContent }}
          />
        </>
      ),
    }
  }

  render() {
    return (
      <Html lang="en">
        <Head>
          <meta charSet="UTF-8" />
          <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
