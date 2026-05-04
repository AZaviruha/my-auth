export interface LoginFormValues {
  username: string;
  password: string;
}
export const getDefaultValues = (): LoginFormValues => ({
  username: '',
  password: '',
});
