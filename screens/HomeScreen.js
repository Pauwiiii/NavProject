import { View, Text, Button, Image, ScrollView, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>

            <Text style={styles.title}>Welcome to Home Page!</Text>

            <Image
                source={ require('../assets/images/logo1.jpg') }
                style={styles.logo}
            />

            <ScrollView contentContainerStyle={styles.scroll}>
                
                <Text style={styles.title2}>Good food is the foundation of a happy life—especially Korean food.</Text>

                <Image
                source={ require('../assets/images/kimchi.jpg') }
                style={styles.image}
                />
                <Image
                source={ require('../assets/images/bingsu.jpg') }
                style={styles.image}
                />
                <Image
                source={ require('../assets/images/bulgogi.jpg') }
                style={styles.image}
                />
                <Image
                source={ require('../assets/images/japchae.jpg') }
                style={styles.image}
                />
                <Image
                source={ require('../assets/images/bibimbap.jpg') }
                style={styles.image}
                />
            </ScrollView>

            <Button
          title="Go Back to Login"
          onPress={() => navigation.navigate('Login')}
        />
        </View>
  );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        padding: 10,
        backgroundColor: '#a53b3bff'
    },

    scroll: { 
        flexGrow: 1, 
        alignItems: 'center', 
        justifyContent: 'center' 
    },

    title: { 
        fontSize: 22, 
        marginVertical: 20, 
        fontWeight: 'bold' ,
        textAlign: 'center',
        color: '#ffff'},

    title2: {
        fontSize: 18, 
        marginVertical: 15, 
        fontWeight: 'bold' ,
        textAlign: 'center',
        color: '#ffff'
    },

    image: { 
        width: 250, 
        height: 150, 
        marginBottom: 15, 
        borderRadius: 10 
    },

    logo: { 
        width: '25%',
        height: 100,
        resizeMode: 'contain',
        alignSelf: 'center'
    },
});