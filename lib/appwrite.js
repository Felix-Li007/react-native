import { Client, Account, Avatars } from 'react-native-appwrite';
// Init your React Native SDK
const client = new Client();

client
    .setEndpoint('https://tor.cloud.appwrite.io/v1') // Your API Endpoint
    .setProject('6961d2d8002d9c546837') // Your project ID
    .setPlatform('dev.uuzz.nativeapp') // Your application ID or bundle ID.
    ;

export const account = new Account(client);
export const avatars = new Avatars(client);
export default client;