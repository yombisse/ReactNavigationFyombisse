import React from "react";
import { View, StyleSheet } from "react-native";
import Label from "../../common/Label";
import Input from "../../common/Input";
import Icone from "../../common/Icon";
import { styles } from "../../specific/styles/style";


export default function FormUserName({value, onChangeText, onPress}){
    return(
        <View style={styles.containerFormName}>
            <View>

            
                <Label style={styles.titl} text={'Username'} />
                <Input 
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={"usernanme"}
                    style={styles.input}
                    secureTextEntry={false}
                />
            </View>
            <View style={styles.iconLeft}>
                <Icone nom={'user'} taille={24} couleur='blue' onPress={onPress} />
                
            </View>
        </View>
    )
}



