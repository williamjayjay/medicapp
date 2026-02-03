import { NavigatorScreenParams } from '@react-navigation/native';

export type RootTabParamList = {
    Dashboard: undefined;
    ProducoesList: NavigatorScreenParams<ProducoesStackParamList>;
    RepassesList: NavigatorScreenParams<RepassesStackParamList>;
};

export type ProducoesStackParamList = {
    List: undefined;
    Detail: { producaoId: string };
};

export type RepassesStackParamList = {
    List: undefined;
    Detail: { repasseId: string };
};