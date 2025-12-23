import React, {useState} from "react";
import { View, ActivityIndicator, Text,Modal, StyleSheet, TouchableOpacity, TextInput, Alert } from "react-native";
import FormUserName from "../../components/specific/Auth/FormUserName";
import FormPassword from "../../components/specific/Auth/FormPassword";
import Label from "../../components/common/Label";
import Button from "../../components/common/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { styles } from "../../components/specific/styles/style";



export default function Formulaire({navigation}){

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [show, setShow] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)


    const login = {
        username,
        password
    }

    function handleConnect(){
        setLoading(true)

        if(username && password){
            setTimeout(()=> {
                setMessage('Connexion réussie')

            setUsername('')
            setPassword('')
            }, 1000)

            AsyncStorage.setItem('infosLogin', JSON.stringify(login))
            
            setTimeout(() => {
            navigation.replace('content')
            setLoading(false)
            }, 1300); 
        }


        
    }

    return(

        <View style={{flex: 1,alignItems:'center',alignContent:'center', backgroundColor: '#5b8bbbff'}}>
            <View style={{ marginTop:150, borderRadius:50, height:'65%', bottom:0, width:'90%', justifyContent: 'center', gap:30, alignItems: 'center', backgroundColor: '#ffffff'}}>
                <Label style={styles.title} text={'Formulaire de connexion'} />

                {message && <Text style={styles.message}>{message}</Text>}
                {error && <Text style={styles.error}>{error}</Text>}

                <View style={styles.containerForm}>
                    
                    <FormUserName 
                        value={username}
                        onChangeText={(username)=> {setUsername(username), setMessage(''), setError('')}}
                        onPress={() => setShow(!show)}
                    />

                    <FormPassword 
                        value={password}
                        onChangeText={(password)=> {setPassword(password), setMessage(''), setError('')}}
                        secureTextEntry={!show}
                        nom={`${show ? 'eye' : 'eye-slash'}`}
                        taille={20}
                        couleur={'gray'}
                        onPress={() => setShow(!show)}
                    /> 

                </View>

                <Button 
                    style={styles.button} 
                    onPress={handleConnect}
                    disabled={!username.trim() || !password.trim() || loading}
                    Children={
                        <>
                            {loading ? (<ActivityIndicator color="#fff"/> 
                            ) : (

                                <Text style={styles.buttonTilte}>Connexion</Text>
                            )}
                        </>
                    }
                />
            </View>
            
        </View>

    )
}


