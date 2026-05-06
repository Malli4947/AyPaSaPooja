import { View, Text } from 'react-native'
import React from 'react'

const Browse = () => {
  return (
<View style={Favoritestyles.container}>
      <StatusBar barStyle="dark-content" hidden={false} backgroundColor="#F77C00" translucent={true} />
      <View style={Favoritestyles.Header}>
        <Image source={require('../Assets/leftarrow.png')} style={Favoritestyles.arrow} />
        <Text style={Favoritestyles.Text}>Favorite Products</Text>
      </View>
      <View style={{paddingVertical: rWidth(152), paddingHorizontal: rWidth(100)}}>
        <Image source={require('../Assets/cart.png')} style={Favoritestyles.cart}/>
        <Text style={Favoritestyles.empty}>Empty Favorite!</Text>
        <Text style={Favoritestyles.subtitle}>It looks like your favorite is empty. Let’s find some products you’ll love! 😋</Text>
        <TouchableOpacity style={Favoritestyles.button} onPress={()=> navigation.navigate('Home')}>
        <Text style={Favoritestyles.buttontext}>Browse</Text>
        </TouchableOpacity>
      </View>

    </View>
  )
}

export default Browse