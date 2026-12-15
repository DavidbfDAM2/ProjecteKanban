using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;

namespace ProjecteKanban.Views
{
    /// <summary>
    /// Lògica d'interacció per a LoginView.xaml
    /// </summary>
    public partial class LoginView : UserControl
    {
        public LoginView()
        {
            InitializeComponent();
        }

        private void BtnLogin_Click(object sender, RoutedEventArgs e)
        {
            string nom = TxtNom.Text.Trim();
            string contrasenya = PwdContrasenya.Password;

            if (string.IsNullOrEmpty(nom))
            {
                MessageBox.Show("Introdueix el teu nom d'usuari.",
                                "Dades incompletes",
                                MessageBoxButton.OK,
                                MessageBoxImage.Warning);
                TxtNom.Focus();
                return;
            }

            if (string.IsNullOrEmpty(contrasenya))
            {
                MessageBox.Show("Introdueix la contrasenya.",
                                "Dades incompletes",
                                MessageBoxButton.OK,
                                MessageBoxImage.Warning);
                PwdContrasenya.Focus();
                return;
            }

            // TODO: validar les credencials quan hi hagi persistència d'usuaris
            MessageBox.Show("Benvingut/da, " + nom + "!",
                            "Login correcte",
                            MessageBoxButton.OK,
                            MessageBoxImage.Information);
        }

        private void BtnCrearCompte_Click(object sender, RoutedEventArgs e)
        {
            // TODO: obrir el formulari de registre quan estigui disponible
            MessageBox.Show("El registre d'usuaris estarà disponible properament.",
                            "Crear compte",
                            MessageBoxButton.OK,
                            MessageBoxImage.Information);
        }

        private void PwdContrasenya_KeyDown(object sender, KeyEventArgs e)
        {
            if (e.Key == Key.Enter)
            {
                BtnLogin_Click(sender, e);
            }
        }
    }
}
