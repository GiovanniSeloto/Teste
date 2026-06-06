import React, { useState } from "react";
import { userApi } from "../../api/User";
import "./UserRegisterButton.css";

export function UserRegisterButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        userName: "",
        userEmail: "",
        userPassword: "",
        active: false,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const openModal = () => {
        setIsOpen(true);
        setError("");
        setSuccess("");
    };

    const closeModal = () => {
        if (!loading) {
            setIsOpen(false);
        }
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, type, checked, value } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (!formData.userName.trim()) {
            setError("O nome do usuario e obrigatorio.");
            return;
        }

        if (!formData.userEmail.trim()) {
            setError("O e-mail do usuario e obrigatorio.");
            return;
        }

        if (!formData.userPassword.trim()) {
            setError("A senha do usuario e obrigatoria.");
            return;
        }

        setLoading(true);

        try {
            await userApi.create({
                userName: formData.userName,
                userEmail: formData.userEmail,
                userPassword: formData.userPassword,
                active: formData.active,
            });

            setFormData({
                userName: "",
                userEmail: "",
                userPassword: "",
                active: false,
            });
            setSuccess("Usuario criado com sucesso.");
        } catch (err: any) {
            if (err.response) {
                setError(err.response.data?.message || `Erro ${err.response.status}: ${err.response.statusText}`);
            } else if (err.request) {
                setError("Erro de conexao. Verifique se o servidor esta rodando.");
            } else {
                setError(err.message || "Erro ao criar usuario.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button className="UserRegisterOpenButton" type="button" onClick={openModal}>
                Criar usuario
            </button>

            {isOpen && (
                <div className="UserModalOverlay" onClick={closeModal}>
                    <div className="UserModal" onClick={(event) => event.stopPropagation()}>
                        <h2>Criar usuario</h2>
                        <form className="UserForm" onSubmit={handleSubmit}>
                            {error && <p className="UserError">{error}</p>}
                            {success && <p className="UserSuccess">{success}</p>}
                            <input
                                className="UserInput"
                                type="text"
                                name="userName"
                                placeholder="Nome"
                                value={formData.userName}
                                onChange={handleChange}
                                disabled={loading}
                                required
                            />
                            <input
                                className="UserInput"
                                type="email"
                                name="userEmail"
                                placeholder="E-mail"
                                value={formData.userEmail}
                                onChange={handleChange}
                                disabled={loading}
                                required
                            />
                            <input
                                className="UserInput"
                                type="password"
                                name="userPassword"
                                placeholder="Senha"
                                value={formData.userPassword}
                                onChange={handleChange}
                                disabled={loading}
                                required
                            />
                            <label className="UserCheckbox">
                                <input
                                    type="checkbox"
                                    name="active"
                                    checked={formData.active}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                                Usuario gerente
                            </label>
                            <div className="UserModalActions">
                                <button className="UserCancelButton" type="button" onClick={closeModal} disabled={loading}>
                                    Cancelar
                                </button>
                                <button className="UserSubmitButton" type="submit" disabled={loading}>
                                    {loading ? "Criando..." : "Criar"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
