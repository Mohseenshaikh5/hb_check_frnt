import * as React from 'react';
import { View } from 'react-native';
import { Button, Dialog, Portal, PaperProvider, Text } from 'react-native-paper';

const CommanModel = ({ open, setOpen, title, body }) => {


    const hideDialog = () => setOpen(false);

    return (

        <Dialog
            visible={open}
            onDismiss={hideDialog}
            style={{ backgroundColor: "#fff" }}

        >
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Content>
                <Text variant="bodyMedium">{body}</Text>
            </Dialog.Content>
            <Dialog.Actions>
                <Button onPress={hideDialog}>cancle</Button>
                <Button onPress={hideDialog}>Done</Button>
            </Dialog.Actions>
        </Dialog>

    );
};

export default CommanModel;