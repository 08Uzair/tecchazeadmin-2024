Important rules to follow - 
 1.Perform yarn install after cloning this repo.
 2.Never push anything on master branch
 3.Always take pull from master branch before starting any new task/screen/component
 4.Store all the images, icons in assets folder

This monorepo is a starter for an Expo + Next.js app using [NativeWind](https://nativewind.dev) for its styling & [Solito](https://solito.dev) for navigation.

## 🗂 Folder layout

- `apps` entry points for each app

   - `expo` ----- you'll be creating files inside of `apps/expo/app` to use file system routing on iOS and Android.


  - `next` ---- just use it as normal next js project , to create a page - add a folder inside apps/next/pages/[pageName]/index.tsx




- `packages` shared packages across apps
  - `app` you'll be importing most files from `app/`
    - `features` (don't use a `screens` folder. organize by feature.)
    - `provider` (all the providers that wrap the app, and some no-ops for Web.)
    - `design` your app's design system. organize this as you please.
      - `typography` (components for all the different text styles)
      - `layout` (components for layouts)
    - `components` ( Reusable components )
    - `navigation` ( routes management )
    - `hook` ( reusable hooks )
    - `auth` ( authentication management)
    - `assets` ( images/icons )
    - `api` ( backend/api calls )

To create a common new page follow this step -

  create a folder with your page name like this - packages/app/features/[pageName]/index.tsx

  To show it on app follow this - 
                                 on packages/provider/navigation/index.tsx add your screen name with route inside NavigationContainer -> linking -> config -> screens
                                 on packages/navigation/native/index.tsx add your <Stack.Screen> with your new page details inside <Stack.Navigator>
                                  Example -  <Stack.Screen
                                              name="new-page"
                                              component={NewPage}
                                              options={{title: 'New Page'}}
                                            />

To show it on web follow this - 
                              add a folder inside apps/next/pages/[pageName]/index.tsx
                              and inside the index.tsx file just export the commonScreen
                              Example - 

                              import { NewCommonScreen } from 'app/features/newScreen'

                              export default NewCommonScreen


for env management - https://github.com/nandorojo/solito/discussions/31


for apk build : eas build -p android --profile preview

for building next app - 
                       cd apps/next
                       yarn build


